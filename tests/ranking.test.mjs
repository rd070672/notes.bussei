import { test, beforeEach } from 'node:test'
import assert from 'node:assert/strict'
import { collectRanking, prepareRanking } from '../.vitepress/theme/build-ranking.mjs'
import { requestLikes } from '../.vitepress/theme/likes.mjs'

beforeEach(t => t.mock.method(console, 'warn', () => {}))

test('通常の公開と手動実行では集計せず、前回の集計時刻と件数を維持する', async () => {
  const previous = { updatedAt: '2026-12-17T12:30:00Z', counts: { '/a': 4 }, partial: true }
  const noCollect = () => assert.fail('定期実行以外で全記事を集計した')
  for (const event of ['push', 'workflow_dispatch']) {
    assert.deepEqual(await prepareRanking(event, previous, noCollect), previous)
    await assert.rejects(prepareRanking(event, {}, noCollect), /上書きを中止/)
  }
})

test('定期実行では目次の記事を集計し、前回の結果を集計処理に渡す', async () => {
  const previous = { updatedAt: '2026-12-17T12:30:00Z', counts: {}, partial: false }
  const next = { updatedAt: '2026-12-18T00:30:00Z', counts: { '/a': 1 }, partial: false }
  const result = await prepareRanking('schedule', previous, async (links, snapshot) => {
    assert.ok(links.length > 0)
    assert.equal(new Set(links).size, links.length)
    assert.deepEqual(snapshot, previous)
    return next
  })
  assert.deepEqual(result, next)
})

test('取得できなかった記事のみを再試行し、待ち時間を守る', async () => {
  const calls = []
  const waits = []
  const read = async link => {
    calls.push(link)
    if (link === '/b' && calls.length === 2) {
      throw Object.assign(new Error('HTTP 429'), { retryAfterMs: 14000 })
    }
    return link === '/b' ? 4 : 0
  }
  const result = await collectRanking(['/a', '/b'], { counts: { '/a': 2, '/old': 7 } },
    read, ms => waits.push(ms))
  assert.deepEqual(calls, ['/a', '/b', '/b'])
  assert.deepEqual(waits, [14000])
  assert.deepEqual(result.counts, { '/a': 2, '/b': 4 })
  assert.equal(result.partial, false)
})

test('一部の障害が続いても成功分を反映し、失敗分は前回の累計を残す', async () => {
  const calls = []
  const result = await collectRanking(['/a', '/b'], { counts: { '/b': 8 } }, async link => {
    calls.push(link)
    if (link === '/b') throw new Error('timeout')
    return 3
  }, () => {})
  assert.equal(result.partial, true)
  assert.deepEqual(result.counts, { '/a': 3, '/b': 8 })
  assert.deepEqual(calls, ['/a', '/b', '/b', '/b'])
})

test('全体障害時は前回の集計日時を維持して打ち切る', async () => {
  const previous = { counts: { '/0': 4 }, updatedAt: '2026-12-16T00:00:00Z' }
  const links = Array.from({ length: 80 }, (_, n) => '/' + n)
  let attempts = 0
  const result = await collectRanking(links, previous, async () => {
    attempts++
    throw new Error('unavailable')
  }, () => {})
  assert.deepEqual(result, { ...previous, partial: true })
  assert.equal(attempts, 40)
})

test('未登録の 404 だけをゼロとし、429 の待ち時間はミリ秒で扱う', async t => {
  const mock = t.mock.method(globalThis, 'fetch', async () =>
    Response.json({ error: 'Key not found' }, { status: 404 }))
  assert.equal(await requestLikes('/a'), 0)
  mock.mock.mockImplementation(async () => new Response('unavailable', { status: 503 }))
  await assert.rejects(requestLikes('/a'), /HTTP 503/)
  mock.mock.mockImplementation(async () =>
    new Response('busy', { status: 429, headers: { 'retry-after': '12500' } }))
  await assert.rejects(requestLikes('/a'), { retryAfterMs: 12500 })
  assert.ok(mock.mock.calls.every(call => call.arguments[0].includes('/get/')))
})
