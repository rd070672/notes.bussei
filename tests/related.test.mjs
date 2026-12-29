import assert from 'node:assert/strict'
import { test } from 'node:test'
import { mkdtempDisposableSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { readCatalog } from '../.vitepress/theme/catalog.mjs'
import { mergedArticles } from '../.vitepress/theme/merged-articles.mjs'
import { relatedArticles } from '../.vitepress/theme/related.mjs'

test('全記事に自分以外の実在する関連記事と冒頭の抜粋がある', () => {
  const root = new URL('../src/', import.meta.url)
  const { sources } = readCatalog(new URL('index.md', root))
  const cards = relatedArticles(sources, root)
  assert.equal(cards.size, sources.size)
  for (const [id, { link, title, note }] of cards) {
    assert.notEqual(link, '/' + id)
    assert.ok(sources.has(link.slice(1)), id)
    assert.ok(title && note.trim(), id)
    assert.ok(Array.from(note).length <= 80 || /^.{1,80}\.\.\.$/u.test(note), id)
    assert.doesNotMatch(title, /\{#.*\}$/)
  }
})

test('新規記事は本文の最初の参照先を優先し、参照がなければ題名を照合する', () => {
  using temp = mkdtempDisposableSync(join(tmpdir(), 'bussei-related-'))
  const sources = new Map()
  function add(id, body) {
    const file = id.split('/')[1] + '.md'
    writeFileSync(join(temp.path, file), body)
    sources.set(id, file)
  }
  add('a/new', '# 熱伝導の測定\n<!-- [例](./other) -->\n[測定器](../b/tool#method) [例](./other)')
  add('a/other', '# 結晶の構造\n[物性](./new)')
  add('b/tool', '# 測定器 {#tool}\n温度計の仕組みを説明する。')
  add('a/heat', '# 熱伝導の理論')
  const cards = relatedArticles(sources, pathToFileURL(temp.path + '/'))
  assert.deepEqual(cards.get('a/new'), {
    link: '/b/tool', title: '測定器', note: '温度計の仕組みを説明する。'
  })
  assert.equal(cards.get('a/other').link, '/a/new')
  assert.equal(cards.get('a/heat').link, '/a/new')
})

test('80文字までは全文を使い、超えた場合だけ省略する。本文中のカードも同じ抜粋を使う', () => {
  using temp = mkdtempDisposableSync(join(tmpdir(), 'bussei-excerpt-'))
  const sources = new Map([['x/a', 'a.md'], ['x/b', 'b.md']])
  const root = pathToFileURL(temp.path + '/')
  writeFileSync(join(temp.path, 'a.md'), '# 元記事\n\n導入文。\n\n<RelatedReading href="/x/b#results" />')
  const limit = '測'.repeat(79) + '🧲'
  for (const suffix of ['', '追加の文字']) {
    writeFileSync(join(temp.path, 'b.md'), '# 参照先\n\n' + limit + suffix + '\n\n## 参考ドキュメント\n- 文献')
    const card = relatedArticles(sources, root).get('x/a')
    assert.equal(card.note, limit + (suffix ? '...' : ''))
    assert.deepEqual(card.inline['/x/b#results'], {
      link: '/x/b#results', title: '参照先', note: card.note
    })
  }
})

test('資料が先にある旧稿の本文を抽出し、リンク、強調、数式、改行を整える', () => {
  using temp = mkdtempDisposableSync(join(tmpdir(), 'bussei-intro-'))
  const sources = new Map([['x/a', 'a.md'], ['x/b', 'b.md']])
  writeFileSync(join(temp.path, 'a.md'), '# 元記事\n\n[紹介先](./b)')
  writeFileSync(join(temp.path, 'b.md'),
    '# 参照先\n\n## 参考ドキュメント\n\n- [資料](https://example.org)\n\n## 概要\n\n' +
    '[結晶](./a)の**弾性**を調べる。\n定数は $C_{11}$ とする。\n\n## 1. 本文\n\n次の段落。')
  const cards = relatedArticles(sources, pathToFileURL(temp.path + '/'))
  assert.equal(cards.get('x/a').note, '結晶の弾性を調べる。 定数は C₁₁ とする。')
})
test('統合元は目次から除き、転送先の記事と節を維持する', () => {
  const root = new URL('../src/', import.meta.url)
  const { sources } = readCatalog(new URL('index.md', root))
  for (const [from, destination] of Object.entries(mergedArticles)) {
    const [to, anchor] = destination.split('#')
    assert.ok(!sources.has(from), from)
    assert.ok(sources.has(to), to)
    if (anchor) {
      const source = readFileSync(new URL(sources.get(to), root), 'utf8')
      assert.ok(source.includes('{#' + anchor + '}'), destination)
    }
  }
  for (const id of ['data/doe', 'data/active-learning', 'data/bo']) {
    assert.ok(sources.has(id), id)
  }
})
