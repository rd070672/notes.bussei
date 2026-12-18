import { execFileSync } from 'node:child_process'
// 移行コミットの日付で旧記事の更新日が上書きされるのを防ぐ。
const first = new Set(execFileSync('git', ['log','--format=%ct','--grep=^Migrate Bussei ','-1'], {encoding:'utf8'}).trim().split('\n').map(s => Number(s)*1000))
function originalUpdate(page, date) {
  if (date && (!page.lastUpdated || first.has(page.lastUpdated))) page.lastUpdated = typeof date === 'number' ? date : Date.parse(date + 'T00:00:00+09:00')
}
import { fileURLToPath, URL } from 'node:url'
import { spawnSync } from 'node:child_process'
import { defineConfig } from 'vitepress'
import { mathRendering } from './math-cache.mjs'
import { readCatalog } from './theme/catalog.mjs'
import { relatedArticles } from './theme/related.mjs'
import dates from './theme/dates.json'

const siteName = 'Notes | Bussei.jp'
const siteOrigin = 'https://notes.bussei.jp'
const math = mathRendering()
const catalog = readCatalog(new URL('../src/index.md', import.meta.url))
const related = relatedArticles(catalog.sources, new URL('../src/', import.meta.url))

// 小分類の導入前も含め、公開 URL ごとに最初に原稿が追加された日を拾う。
function readWritingDates() {
  const history = spawnSync('git', [
    'log', '--format=@%as', '--no-renames', '--diff-filter=A', '--name-only', '--', 'src/*/*.md'
  ], { cwd: new URL('../', import.meta.url), encoding: 'utf8' })
  const dates = new Map<string, string>()
  if (history.status !== 0) {
    console.warn('Git 履歴を取得できないため執筆日を省略します。', history.stderr || history.error)
    return dates
  }
  let date = ''
  for (const line of history.stdout.split(/\r?\n/)) {
    if (line.startsWith('@')) date = line.slice(1)
    const match = line.match(/^src\/([^/]+)\/(?:[^/]+\/)?([^/]+)\.md$/)
    if (match) dates.set('/' + match[1] + '/' + match[2], date)
  }
  return dates
}
const writingDates = readWritingDates()

function articleForPath(relativePath: string) {
  return catalog.articles.get(catalog.rewrites(relativePath).replace(/\.md$/, ''))
}

// https://vitepress.dev/reference/site-config
export default defineConfig({

  base: '/',
  lang: 'ja-JP',
  sitemap: { hostname: siteOrigin },
  srcDir: 'src',
  // 小分類を移動しても記事 ID と公開 URL は「分野/ファイル名」のままにする。
  rewrites: path => catalog.rewrites(path),
  buildConcurrency: 8,
  title: siteName,
  description: "材料科学と物性物理の基礎から、理論・計算・実験・データ解析の手法と応用までを解説します。",

  lastUpdated: true,

  cleanUrls: true,
  ...math,
  markdown: {
    ...math.markdown,
    // Cython のソースと表示名を維持し、Python の共通構文を色分けする。
    languageAlias: { cython: 'python' },
    preConfig(md) {
      // タイトル直後に執筆日といいねを置く。末尾は記事フッターで表示する。
      md.core.ruler.after('block', 'article-favorite', state => {
        const article = articleForPath(state.env.relativePath ?? '')
        if (!article) return
        const heading = state.tokens.findIndex(t => t.type === 'heading_close' && t.tag === 'h1')
        const button = new state.Token('html_block', '', 0)
        button.content = '<ArticleFavorite link="' + article.link + '" position="top" />\n'
        state.tokens.splice(heading + 1, 0, button)
        // 冒頭の資料欄が h3 の旧稿や、資料欄のない講義録・周期表も対象。
        const sections = state.tokens.flatMap((token, index) =>
          token.type === 'heading_open' && token.level === 0 && index > heading ? [index] : [])
        const refs = sections.slice(0, 2).find(i =>
          /^(?:\d+\.\s*)?参考(?:にした)?(?:ドキュメント|リンク|文献)/.test(state.tokens[i + 1].content))
        const start = sections.find(i => i > (refs ?? heading) && state.tokens[i].tag === 'h2')
        const card = new state.Token('html_block', '', 0)
        card.content = '<RelatedReading />\n'
        state.tokens.splice(start ?? heading + 2, 0, card)
      })
    }
  },
  transformPageData(page) {
    const { relativePath, frontmatter } = page
    originalUpdate(page, dates.updated[page.filePath ?? relativePath])
    const article = articleForPath(relativePath)
    if (relativePath === 'index.md') {
      frontmatter.recent = catalog.recent(frontmatter.recent)
      frontmatter.fields = catalog.nav
    } else if (relativePath === 'favorites.md' || relativePath === 'ranking.md') {
      frontmatter.articles = Array.from(catalog.articles.values())
    } else if (article) {
      frontmatter.pageClass = 'article-page'
      frontmatter.articleLink = article.link
      frontmatter.relatedReading = related.get(article.link.slice(1))
      frontmatter.writtenOn = dates.written[page.filePath ?? relativePath] ?? writingDates.get(article.link)
      const share = new URL('https://x.com/intent/tweet')
      share.searchParams.set('text', page.title.replace(/\s*\{#[^}]+\}\s*$/, ''))
      share.searchParams.set('url', new URL(article.link, siteOrigin).href)
      frontmatter.shareUrl = share.href
      // 標準フッターとの二重表示を避け、関連書籍より前に更新日を置く。
      frontmatter.updatedAt = page.lastUpdated
      delete page.lastUpdated
    }
  },

  // page には小分類のフォルダ名を除いた公開用のパスが渡される。
  transformHead({ page, pageData }) {
    if (page === '404.md') return []
    const path = page === 'index.md' ? '/' : '/' + page.replace(/\/index\.md$/, '/').replace(/\.md$/, '')
    const url = new URL(path, siteOrigin).href
    return [
      ['link', { rel: 'canonical', href: url }],
      ['meta', { property: 'og:url', content: url }],
      ['meta', { property: 'og:title', content: pageData.title || 'Notes | Bussei.jp' }],
      ['meta', { property: 'og:description', content: pageData.description || pageData.title || '物性物理と材料科学' }]
    ]
  },

  head: [
    ['meta', { property: 'og:type', content: 'website' }],
    ['script', {
      async: '',
      src: 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7426633673243107',
      crossorigin: 'anonymous'
    }],

    ['script', {}, `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
      new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
      j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
      'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
      })(window,document,'script','dataLayer','GTM-P94M7K39');`
    ],

    ["link", { rel: "icon", type: "image/svg+xml", href: "/bussei.svg" }],

    ["meta", { property: "og:image", content: siteOrigin + '/images/crystal.jpg' }],
    ["meta", { property: "og:site_name", content: siteName }],
  ],

  // https://vitepress.dev/reference/default-theme-config
  themeConfig: {
    siteTitle: 'Notes',
    search: {
      provider: 'local',
      options: {
        locales: {
          root: {
            translations: {
              button: { buttonText: '記事を検索', buttonAriaLabel: '記事を検索' },
              modal: {
                noResultsText: '該当する記事がありません',
                resetButtonTitle: '検索語を消去',
                footer: { selectText: '選択', navigateText: '移動', closeText: '閉じる' }
              }
            }
          }
        }
      }
    },
    returnToTopLabel: 'ページ上部へ',
    sidebarMenuLabel: '分野別記事',
    outline: { label: 'この記事の目次' },
    docFooter: { prev: '前の記事', next: '次の記事' },

    nav: [
      { text: 'ホーム', link: '/' },
      { text: '最新記事', link: '/#最新記事' },
      { text: '分野別記事', items: catalog.nav },
      { text: 'お気に入り', link: '/favorites' },
      { text: '人気記事', link: '/ranking' },
      {
        text: 'その他',
        items: [
          { text: 'このサイトについて', link: '/about' },
          { text: '変更履歴', link: '/changelog' },
          { text: 'プライバシーポリシー', link: '/privacy' },
        ],
      },
    ],

    sidebar: [
      ...catalog.sidebar,
      { text: 'ホーム', link: '/' },
      { text: 'このサイトについて', link: '/about' },
      { text: '更新履歴', link: '/changelog' },
    ],

    socialLinks: [
      { icon: 'x', link: 'https://x.com/antimeron' },
      { icon: 'github', link: 'https://github.com/rd070672/notes.bussei' }
    ],

    footer: {
      message: '<a href="/about">運営情報</a> <a href="/privacy">プライバシーポリシー</a> <a href="https://bussei.jp/contact">お問い合わせ</a>' ,
      copyright: '<a href="/about#copyright">© 2026– Bussei.jp. All rights reserved.</a>',
    },
  },

  // https://vitepress.dev/guide/extending-default-theme#overriding-internal-components
  vite: {
    resolve: {
      alias: [
        {
          find: /^.*\/VPHome\.vue$/,
          replacement: fileURLToPath(
            new URL('./theme/components/VPHome.vue', import.meta.url)
          )
        },
        {
          find: /^.*\/VPNavBarHamburger\.vue$/,
          replacement: fileURLToPath(
            new URL('./theme/components/VPNavBarHamburger.vue', import.meta.url)
          )
        }

      ]
    }
  }
})
