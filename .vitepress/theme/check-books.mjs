// Validate rendered links, including article footers and preserved English pages.
// A code example in a tutorial must not count as a placement.
import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { Parser } from 'htmlparser2'

const root = '.vitepress/dist'
const placements = new Map()
for (const file of readdirSync(root, { recursive: true })) {
  if (!file.endsWith('.html')) continue
  const html = readFileSync(join(root, file), 'utf8')
  if (!html.includes('amazon.co.jp') && !html.includes('associate-disclosure')) continue
  const books = new Set()
  let disclosures = 0
  new Parser({
    onopentag(tag, { href, class: className }) {
      if (tag === 'p' && className === 'associate-disclosure') disclosures++
      if (tag !== 'a' || !href?.includes('amazon.co.jp/')) return
      const url = new URL(href, 'https://notes.bussei.jp')
      if (!/^(www\.)?amazon\.co\.jp$/.test(url.hostname)) return
      const asin = url.pathname.match(/\/(?:dp|gp\/product)\/([A-Z0-9]{10})(?:\/|$)/i)?.[1]?.toUpperCase()
      if (!asin) return
      if (/^en[\\/]/.test(file)) throw Error(`${file}: unexpected Amazon product link on English page`)
      if (url.searchParams.get('tag') !== 'bussei-22') throw Error(`${file}: invalid tracking ID for ${asin}`)
      if (books.has(asin) || books.size >= 2) throw Error(`${file}: duplicate book or more than two books (${asin})`)
      books.add(asin)
      const pages = placements.get(asin) ?? []
      pages.push(file)
      placements.set(asin, pages)
    }
  }).end(html)
  if (disclosures !== (books.size ? 1 : 0)) {
    throw Error(`${file}: ${books.size} Amazon links, ${disclosures} footer disclosures`)
  }
}
for (const [asin, pages] of placements) console.log(`[books] ${asin} ${pages.join(', ')}`)
