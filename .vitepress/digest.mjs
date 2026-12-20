import { readFileSync, writeFileSync } from 'node:fs'
const source = readFileSync('src/index.md','utf8')
import { readCatalog } from './theme/catalog.mjs'
const catalog = readCatalog('src/index.md')
const dates = Object.fromEntries(Array.from(source.split('hero:')[0].matchAll(/^  ([\w-]+\/[\w-]+): ["']?(\d{4}-\d\d-\d\d)/gm), m => [m[1],m[2]]))
const items = catalog.recent(dates).map(({text, link, date, field}) => {
  const file = catalog.sources.get(link.slice(1))
  const title = file && link.startsWith('/elem/')
    ? readFileSync('src/'+file,'utf8').match(/^# (.+)$/m)?.[1].trim() || text
    : text
  return {title,path:link,detail:date+' ・ '+field}
})
if (!items.length) throw new Error('ダイジェストの項目がありません')
writeFileSync('src/public/digest.json',JSON.stringify(items.slice(0,30),null,2)+'\n')
