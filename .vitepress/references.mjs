// Operate on Markdown blocks so that code examples, footnotes and nested
// headings keep their original contents. VitePress builds the outline afterward.
export function moveReferences(state) {
  const tokens = state.tokens
  const headings = tokens.flatMap((t, i) =>
    t.type === 'heading_open' && !t.level ? [i] : [])
  const blocks = []
  const aliases = new Set()
  for (const [j, i] of headings.entries()) {
    const raw = tokens[i + 1].content.trim()
    const title = raw.replace(/\s*\{#[^}]+\}$/, '')
    if (!/^(?:\d+[.．]\s*)?(?:その他)?参考(?:にした)?(?:ドキュメント|リンク|文献|資料|情報|sources|ソース|$)/i.test(title)) continue
    const id = raw.match(/\{#([^}]+)\}$/)?.[1] || title.normalize('NFKD').replace(/\s+/g,'-')
    if (id !== '参考文献' && /^[\p{L}\p{M}\d_.・-]+$/u.test(id)) aliases.add(id)
    blocks.push([i, headings[j + 1] ?? tokens.length])
  }
  if (!blocks.length) return
  const [i] = blocks[0]
  const heading = tokens.slice(i, i + 3)
  const content = blocks.map(([start, end]) => tokens.slice(start + 3, end))
  for (const [start, end] of blocks.reverse()) tokens.splice(start, end - start)
  heading[0].tag = heading[2].tag = 'h2'
  heading[0].markup = heading[2].markup = '##'
  heading[1].content = '参考文献'
  if (aliases.size) {
    const anchors = new state.Token('html_block', '', 0)
    anchors.content = [...aliases].map(id => '<span class="reference-anchor" id="' + id + '"></span>').join('') + '\n'
    tokens.push(anchors)
  }
  tokens.push(...heading)
  let number = 1
  for (const group of content) {
    for (const t of group) {
      if (t.type === 'ordered_list_open' && !t.level) t.attrSet('start', String(number))
      if (t.type === 'list_item_open' && t.level === 1 && t.markup === '.') number++
      tokens.push(t)
    }
  }
}
