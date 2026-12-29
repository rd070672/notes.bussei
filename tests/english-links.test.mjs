import assert from 'node:assert/strict'
import test from 'node:test'
import {readFileSync} from 'node:fs'
import {editBlocks} from '../.vitepress/theme/english/build.mjs'
import articles from '../.vitepress/theme/english/articles.mjs'
import {configureArticles, hasEnglish, localizeLink, makeEnglish} from '../.vitepress/theme/english/words.mjs'

const origin = 'https://notes.bussei.jp'
configureArticles(articles, origin)

test('Relative links resolve from the article in both static HTML and the browser', () => {
  for (const page of ['/calc/aimd', '/en/calc/aimd']) {
    assert.equal(localizeLink('./aimd-amorphous#quench', page), '/en/calc/aimd-amorphous#quench')
    assert.equal(localizeLink('./md?view=1#integration', page), '/en/calc/md?view=1#integration')
    assert.equal(localizeLink('../data/ml-potential#energy', page), '/en/data/ml-potential#energy')
    const fallback = localizeLink('./md-potential?view=1#time', page)
    assert.equal(fallback, '/calc/md-potential?view=1#time')
    assert.equal(hasEnglish(new URL(fallback, origin)), false)
    assert.equal(localizeLink('./../data/ml-potential-basis', page), '/data/ml-potential-basis')
    for (const href of ['#time', './sample.csv', '/en/calc/aimd', 'mailto:author@example.com']) {
      assert.equal(localizeLink(href, page), href)
    }
  }
})

test('External references keep their article, query and section in English', () => {
  const destinations = [
    ['https://docs.python.org/ja/3.12/tutorial/venv.html', 'https://docs.python.org/3.12/tutorial/venv.html'],
    ['https://vitepress.dev/ja/guide/deploy#github-pages', 'https://vitepress.dev/guide/deploy#github-pages'],
    ['https://docs.github.com/ja/pages/quickstart', 'https://docs.github.com/en/pages/quickstart'],
    ['https://support.google.com/analytics/answer/1?hl=ja&x=2#section', 'https://support.google.com/analytics/answer/1?hl=en&x=2#section'],
    ['https://developer.mozilla.org/ja/docs/Web', 'https://developer.mozilla.org/en-US/docs/Web'],
    ['https://nodejs.org/ja', 'https://nodejs.org/en'],
    ['https://www.jstage.jst.go.jp/article/x/-char/ja/', 'https://www.jstage.jst.go.jp/article/x/-char/en/'],
  ]
  for (const [source, target] of destinations) {
    assert.equal(localizeLink(source), target)
    assert.equal(localizeLink(target), target)
  }
  for (const url of ['https://example.org/ja/source?hl=ja', 'https://notes.bussei.jp/ads.txt']) {
    assert.equal(localizeLink(url), url)
  }
})

test('The XAFS guide and reference article link to their English counterparts', () => {
  assert.equal(localizeLink('./../exp/sr-xafs', '/en/calc/feff10'), '/en/exp/sr-xafs')
  assert.equal(localizeLink('/calc/feff10#exafs'), '/en/calc/feff10#exafs')
  const script = 'https://tools.bussei.jp/tools/feff/feff-local.py'
  assert.equal(localizeLink(script), script)
})

test('Scoped paragraphs keep commands, links and the source content for hydration', () => {
  const body = '端末で<code data-v-f33f>--check</code>を実行し、<a href="#test" data-v-f33f>接続</a>。'
  const blocks = []
  const edits = {'端末で~を実行し、[接続]。': 'Run ~ in a terminal and [connect].'}
  const html = editBlocks('<p data-v-f33f>' + body + '</p>', edits, blocks)
  assert.deepEqual(blocks, [body])
  assert.equal(html, '<p data-v-f33f data-en-block="0">Run <code data-v-f33f>--check</code> in a terminal and <a href="#test" data-v-f33f>connect</a>.</p>')
})

test('Saved articles use the English title for both the link and the remove action', () => {
  const translate = makeEnglish({'計算例': 'Example calculation'})
  assert.equal(translate('計算例をお気に入りから外す'), 'Remove “Example calculation” from favorites')
  assert.equal(translate('2026/12/29 登録'), 'Saved Dec 29, 2026')
  assert.equal(translate('1件　登録が新しい順'), '1 favorite · Most recently saved first')
  assert.equal(translate('2件　登録が新しい順'), '2 favorites · Most recently saved first')
  assert.equal(translate('2位'), '#2')
})

test('Latest Notes uses one label and preserves counts when filtering by topic', () => {
  const labels = JSON.parse(readFileSync(new URL('../.vitepress/theme/english/labels.json', import.meta.url), 'utf8'))
  const translate = makeEnglish(labels)
  assert.equal(translate('新着記事'), 'Latest Notes')
  assert.equal(translate('最新記事'), 'Latest Notes')
  assert.equal(translate('最新記事をカテゴリで絞り込む'), 'Filter latest notes by topic')
  assert.equal(translate('理論・計算　18 / 30 件を表示'), 'Theory and Computation · Showing 18 of 30 notes')
  assert.equal(translate('データサイエンスで絞り込む'), 'Filter by Data Science')
  assert.equal(translate('研究室運営の目次を見る'), 'Browse Lab Management')
  assert.equal(localizeLink('/calc/feff10', '/en/'), '/en/calc/feff10')
  assert.equal(localizeLink('/calc/md', '/en/'), '/en/calc/md')
})
