import { readFileSync, writeFileSync } from 'node:fs'
import { setTimeout as sleep } from 'node:timers/promises'
import { readCatalog } from './catalog.mjs'
import { requestLikes } from './likes.mjs'

async function readPrevious() {
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const res = await fetch('https://notes.bussei.jp/ranking.json?ts=' + Date.now(), {
        cache: 'no-store', signal: AbortSignal.timeout(8000)
      })
      if (!res.ok) throw new Error('HTTP ' + res.status)
      const data = await res.json()
      if (!data.counts || typeof data.counts !== 'object' || Array.isArray(data.counts) ||
          !Number.isFinite(Date.parse(data.updatedAt))) throw new Error('invalid ranking')
      return data
    } catch (error) {
      console.warn('前回の集計の取得に失敗', attempt, error.message)
      if (attempt < 3) await sleep(attempt * 2000)
    }
  }
  return JSON.parse(readFileSync(new URL('../../src/public/ranking.json', import.meta.url), 'utf8'))
}

// 再試行を含め、Abacus の上限（10 秒に 30 件）を超えないよう全バッチを間隔を空けて送る。
export async function collectRanking(links, previous, read = requestLikes, wait = sleep) {
  const counts = {}
  for (const link of links) {
    const value = previous.counts?.[link]
    if (Number.isSafeInteger(value) && value > 0) counts[link] = value
  }
  const batchSize = 8
  let pending = links
  let delay = 0
  let emptyBatches = 0
  for (let attempt = 1; attempt <= 3 && pending.length; attempt++) {
    const retry = []
    for (let start = 0; start < pending.length; start += batchSize) {
      if (delay) await wait(delay)
      delay = 3600
      const batch = pending.slice(start, start + batchSize)
      const results = await Promise.allSettled(batch.map(link => read(link)))
      let successes = 0
      for (const [i, result] of results.entries()) {
        const link = batch[i]
        if (result.status === 'fulfilled') {
          successes++
          if (result.value > (counts[link] ?? 0)) counts[link] = result.value
        } else {
          retry.push(link)
          delay = Math.max(delay, result.reason?.retryAfterMs || 0)
          console.warn('いいね数を取得できません', link, attempt, result.reason?.message)
        }
      }
      emptyBatches = successes ? 0 : emptyBatches + 1
      if (emptyBatches >= 3) {
        // 全体障害時は残りの記事を未取得として扱い、少数の再試行で復旧を確認する。
        retry.push(...pending.slice(start + batch.length))
        break
      }
    }
    pending = retry
    delay = Math.max(delay, attempt * 10000)
  }
  const fetched = links.length - pending.length
  console.log('いいね数を取得した記事数', fetched, '/', links.length)
  const updatedAt = fetched ? new Date().toISOString() : previous.updatedAt ?? null
  return { updatedAt, counts, partial: pending.length > 0 }
}

export async function prepareRanking(eventName, previous, collect = collectRanking) {
  if (eventName !== 'schedule') {
    if (!previous.updatedAt) throw new Error('前回のランキングを取得できないため、空の集計結果での上書きを中止します。')
    console.log('公開中のランキングを再利用', previous.updatedAt)
    return previous
  }
  const catalog = readCatalog(new URL('../../src/index.md', import.meta.url))
  const links = Array.from(catalog.articles.values(), article => article.link)
  const ranking = await collect(links, previous)
  if (ranking.partial && !Object.keys(ranking.counts).length) {
    throw new Error('集計が不完全で、維持できる累計もありません。')
  }
  return ranking
}

if (import.meta.main) {
  const ranking = await prepareRanking(process.env.GITHUB_EVENT_NAME, await readPrevious())
  writeFileSync('ranking.json', JSON.stringify(ranking))
}
