import { readFileSync } from 'node:fs'
import MarkdownIt from 'markdown-it'
import selections from './related.json' with { type: 'json' }

const md = new MarkdownIt({ html: true })
const excerptLength = 80
const symbols = {
  alpha: 'α', delta: 'δ', varepsilon: 'ε', mu: 'μ', omega: 'ω', Theta: 'Θ',
  hbar: 'ℏ', ell: 'ℓ', propto: '∝', max: 'max', times: '×', pm: '±', pi: 'π'
}

// カードにはリンクや装飾を含めず、導入文の短い数式も文字として表示する。
function plainMath(_, formula) {
  return formula.replace(/\\(?:mathbf|mathrm|mathbb|text)\{([^{}]+)\}/g, '$1')
    .replace(/\\([a-zA-Z]+)/g, (_, name) => symbols[name] ?? name)
    .replace(/_(?:\{(\d+)\}|(\d))/g, (_, digits, digit) =>
      (digits ?? digit).replace(/\d/g, n => '₀₁₂₃₄₅₆₇₈₉'[n]))
    .replace(/\^2\b/g, '²').replace(/\^\*/g, '∗').replace(/[{}]/g, '')
}

function excerpt(body) {
  // 参考資料や小見出しから始まる旧稿でも、最初の本文段落を探す。
  const first = body.split(/^#{2,6}\s/m, 1)[0]
  const tokens = md.parse((first.trim() ? first : body).replace(/\$([^$\n]+)\$/g, plainMath), {})
  let intro = ''
  for (const [i, token] of tokens.entries()) {
    if (token.type === 'heading_open' && intro) break
    if (token.type !== 'inline' || tokens[i - 1]?.type !== 'paragraph_open') continue
    if (!intro && (token.level !== 1 || /^(?:https?:\/\/|作成[：:])/.test(token.content))) continue
    const line = token.children.map(child => {
      if (child.type === 'text' || child.type === 'code_inline') return child.content
      if (child.type === 'softbreak' || child.type === 'hardbreak') return ' '
      return ''
    }).join('').trim()
    if (!line) continue
    intro += (intro ? ' ' : '') + line
    // 箇条書きへ続く導入文は、文の途中で途切れないよう次の行も読む。
    if (intro.length > excerptLength || !/[、,：:]$/.test(line) && token.level === 1) break
  }
  const chars = Array.from(intro.replace(/\s+/g, ' ').trim())
  return chars.length > excerptLength
    ? chars.slice(0, excerptLength).join('').trimEnd() + '...'
    : chars.join('')
}

export function relatedArticles(sources, root) {
  const articles = new Map()
  for (const [id, path] of sources) {
    const text = readFileSync(new URL(path, root), 'utf8')
      .replace(/<!--[\s\S]*?-->|\x60{3}[\s\S]*?\x60{3}/g, '')
    const heading = text.match(/^# +(.+)$/m)
    const title = heading?.[1].replace(/\s*\{#[^}]+\}\s*$/, '').trim()
    if (!title) throw new Error('記事タイトルがありません: ' + path)
    const body = text.slice(heading.index + heading[0].length).trim()
    const topics = [...body.matchAll(/^## +(.+)$/gm)].map(m=>m[1].replace(/\s*\{#.*$/,'').replace(/^[\d.．]+\s*/,'').trim())
      .filter(t=>t.length>2 && t.length<=32 && !/[<>{}$*\[\]]|参考|文献|はじめに|まとめ|リンク|おわりに|目次|基本情報|演習|概要/.test(t))
    const outline = [...new Set(topics)].filter(t => t !== 'この記事からわかること').slice(0,3)
    while(outline.join('、').length>71)outline.pop()
    articles.set(id, { title, text, category: path.split('/')[1], note: outline.length?'主な内容　'+outline.join('、'):excerpt(body) })
  }

  function card(id, link) {
    const target = link.slice(1).split('#')[0]
    const article = articles.get(target)
    if (id === target || !article) {
      throw new Error('関連記事の指定を確認してください: ' + id + ' → ' + link)
    }
    return { link, title: article.title, note: article.note }
  }

  const result = new Map()
  for (const [id, source] of articles) {
    const target = selections[id] ?? suggest(id, source, articles)
    const main = card(id, '/' + target)
    for (const [, href] of source.text.matchAll(/<RelatedReading\s+href="([^"]+)"\s*\/>/g)) {
      main.inline ??= {}
      main.inline[href] = card(id, href)
    }
    result.set(id, main)
  }
  return result
}

// 新規記事は執筆者が最初に参照した記事を優先。未指定なら小分類と題名の共通語で選ぶ。
function suggest(id, source, articles) {
  const field = id.split('/')[0]
  const links = source.text.matchAll(/(?<!!)\[[^\]]+\]\((\.{0,2}\/[-\w/]+)(?:#[^)]*)?\)/g)
  for (const [, path] of links) {
    const target = path.replace(/^\.\//, field + '/').replace(/^(?:\.\.)?\//, '')
    if (target !== id && articles.has(target)) return target
  }
  const terms = new Set(source.title.match(/[A-Za-z0-9]+|[ァ-ヶー]+|[一-龠]{2,}/g))
  let best, high = -1
  for (const [candidate, article] of articles) {
    if (candidate === id) continue
    let score = candidate.startsWith(field + '/') ? 1 : 0
    if (score && article.category === source.category) score += 3
    for (const term of terms) if (article.title.includes(term)) score += 2
    if (score > high) { best = candidate; high = score }
  }
  if (!best) throw new Error('関連記事の候補がありません: ' + id)
  return best
}
