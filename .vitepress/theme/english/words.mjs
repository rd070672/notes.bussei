// Used both by the static build and by interactive labels on the English pages.
const japanese=/[\u3041-\u30fa\u3400-\u9fff]/
function needsEnglish(s){
 return japanese.test(s)||/[（）、]/.test(s)||['Favorite','DOI：'].includes(s.trim())
}
function normalize(s){return s.trim().replace(/\s+/g,' ').replace(/&amp;/g,'&').replace(/&#39;|&apos;/g,"'").replace(/&quot;/g,'"').replace(/&lt;/g,'<').replace(/&gt;/g,'>')}
function pieces(s){
 return normalize(s).split(/(?<=[。！？])\s*/u).flatMap(x=>x.length>360?x.split(/(?<=、)/):[x])
}
function makeEnglish(dict,missing=()=>{},found=()=>{}){
 function phrase(key){
   if(key.match(/^arXiv 投稿日：/))return key.replace('arXiv 投稿日：','Submitted to arXiv · ')
   if(key.match(/^記事公開日 \d{4}-/))return key.replace('記事公開日','Published')
   if(key==='DOI：')return 'DOI · '
   if(!japanese.test(key))return key==='Favorite'?'Favorites':key
   if(key.startsWith('/ '))return '/ '+translate(key.slice(2))
   let m
   if(m=key.match(/^(.+?)\s+(\d+)\s*\/\s*(\d+)\s*件を表示$/))return translate(m[1])+' · Showing '+m[2]+' of '+m[3]+' notes'
   if((m=key.match(/^(.+)で絞り込む$/))&&Object.hasOwn(dict,m[1]))return 'Filter by '+translate(m[1])
   if(m=key.match(/^(.+)の目次を見る$/))return 'Browse '+translate(m[1])
   if(m=key.match(/^([\d,]+)件\s*登録が新しい順$/))return m[1]+(m[1]==='1'?' favorite':' favorites')+' · Most recently saved first'
   if(m=key.match(/^(\d{4})\/(\d{1,2})\/(\d{1,2})\s*登録$/))return 'Saved '+translate(m[1]+'年'+m[2]+'月'+m[3]+'日')
   if(m=key.match(/^(.+)をお気に入りから外す$/))return 'Remove “'+translate(m[1])+'” from favorites'
   if(m=key.match(/^(\d+)位$/))return '#'+m[1]
   if(m=key.match(/^記事更新日? (\d{4}-\d\d-\d\d)$/))return 'Updated '+m[1]
   if(m=key.match(/^(\d+) 記事$/))return m[1]+' articles'
   if(m=key.match(/^(\d{4})年(\d+)月$/))return ['January','February','March','April','May','June','July','August','September','October','November','December'][+m[2]-1]+' '+m[1]
   if(m=key.match(/^(.+?) · 配位数 (\d+)$/))return m[1]+' · Coordination number '+m[2]
   if(m=key.match(/^分野別記事 ([\d,]+)件 ・ 新しい順$/))return m[1]+' articles · Newest first'
   // PhaseLever.vue updates these labels and the SVG description with each slider change.
   if(m=key.match(/^(\d+) ℃、B (\d+) wt\.% における平衡状態$/))return 'Equilibrium at '+m[1]+' °C and '+m[2]+' wt.% B'
   if(m=key.match(/^全体の B 濃度 (\d+) wt\.%$/))return 'Overall B content '+m[1]+' wt.%'
   if(m=key.match(/^温度 (\d+) ℃$/))return 'Temperature '+m[1]+' °C'
   if(m=key.match(/^● B 濃度 α 相 ([\d.]+) wt\.%、液相 ([\d.]+) wt\.%$/))return '● B content — α '+m[1]+' wt.%, liquid '+m[2]+' wt.%'
   if(m=key.match(/^質量分率 α 相 ([\d.]+%)、液相 ([\d.]+%)$/))return 'Mass fractions — α '+m[1]+', liquid '+m[2]
   if(m=key.match(/^(α 相|液相)のみ。$/))return m[1]==='α 相'?'Solid α only.':'Liquid only.'
   if(m=key.match(/^B 濃度は全体と同じ (\d+) wt\.%$/))return 'B content equals the overall composition of '+m[1]+' wt.%'
   if(Object.hasOwn(dict,key)){found(key,dict[key]);return dict[key]}
   if(m=key.match(/^測定順のまま ([\d,]+) 点を結んでいます。$/))return 'The curve connects '+m[1]+' points in measurement order.'
   if(m=key.match(/^CSV の列名は T_K, x_(\w+), dG_eV_atom, phase。$/))return 'CSV columns: T_K, x_'+m[1]+', dG_eV_atom, phase.'
   if(m=key.match(/^matminer ([\d.]+) の組成特徴量を使用しました。$/))return 'Composition features use matminer '+m[1]+'.'
   if(m=key.match(/^投稿日[：:]\s*(\d{4}-\d{2}-\d{2})$/))return 'Submitted '+m[1]
   if(m=key.match(/^(\d{4})年(\d{1,2})月(\d{1,2})日\s+(\d{1,2}:\d{2})\s*集計（日本時間）$/))return 'Updated '+translate(m[1]+'年'+m[2]+'月'+m[3]+'日')+' at '+m[4]+' JST'
   if(m=key.match(/^いいね\s*([\d,]+)\s*件$/))return m[1]+(m[1]==='1'?' like':' likes')
   if(m=key.match(/^(\d+)位$/))return '#'+m[1]
   if(m=key.match(/^(\d{4})年$/))return m[1]
   if(m=key.match(/^(?:表示中の)?([\d,]+)件をCSVで保存$/))return 'Export '+m[1]+' rows as CSV'
   if(m=key.match(/^さらに\s*([\d,]+)\s*件を表示$/))return 'Show '+m[1]+' more'
   if(m=key.match(/^(.+) ごと$/))return 'By '+translate(m[1])
   if(m=key.match(/^(.+) のモル分率（%）$/))return 'Mole fraction of '+m[1]+' (%)'
   if(m=key.match(/^(.+?) ペア ([\d,]+) 本（理想ランダム ([\d.]+) 本）$/))return m[1]+' pairs: '+m[2]+' (random: '+m[3]+')'
   if(m=key.match(/^(\S+) の第(\d+)近接に (\S+) がある確率 (.+)$/))return 'P('+m[3]+' | '+m[1]+', shell '+m[2]+') = '+m[4]
   if(m=key.match(/^シード値を指定（現在 (.+)）$/))return 'Set seed (current: '+m[1]+')'
   if(m=key.match(/^(.+) の大きい順$/))return translate(m[1])+' (descending)'
   if(m=key.match(/^(.+) の散布図。?$/))return 'Scatter plot: '+translate(m[1])
   if(m=key.match(/^(.+) と (.+)$/))return translate(m[1])+' and '+translate(m[2])
   if(m=key.match(/^(.+?) ・ ([A-Za-z][\w.%-]+)$/))return translate(m[1])+' · '+m[2]
   if(m=key.match(/^説明変数と (.+) の相関を確認$/))return 'Feature correlations with '+m[1]
   if(m=key.match(/^説明変数を選ぶ ([\d,]+) 列$/))return 'Select features ('+m[1]+') '
   if(m=key.match(/^全 ([\d,]+) 行 有効 ([\d,]+) 行 除外 ([\d,]+) 行$/))return m[1]+' rows · '+m[2]+' valid · '+m[3]+' excluded'
   if(m=key.match(/^主成分得点 ([\d,]+) 件$/))return 'PCA scores ('+m[1]+')'
   if(m=key.match(/^第(\d+)主成分までの累積寄与率は ([\d.]+)% です。$/))return 'The first '+m[1]+' components explain '+m[2]+'% of the variance.'
   if(m=key.match(/^出典 (.+)$/))return 'Source: '+translate(m[1])
   if(m=key.match(/^(.+) ほか$/))return m[1].replaceAll('、',', ')+', …'
   if(m=key.match(/^座標（(.+)）$/))return 'Coordinates ('+m[1]+')'
   if(m=key.match(/^(.+?) 座標（(.+)）$/))return m[1]+' · Coordinates ('+m[2]+')'
   if((m=key.match(/^(.+?) \((eV|GPa|K|Pa|T|A\/m)\)$/))&&japanese.test(m[1]))return translate(m[1])+' ('+m[2]+')'
   if(m=key.match(/^([A-Za-z0-9-]+) (\d+)件$/))return m[1]+' ('+m[2]+')'
   if(m=key.match(/^計算中(.*)$/))return 'Calculating'+m[1]
   if(m=key.match(/^選んだ元素で次元削減（(\d+)件）$/))return 'Analyze selected spectra ('+m[1]+')'
   if(m=key.match(/^下の解析対象は現在 ([\d,]+) 件です。$/))return m[1]+' spectra selected.'
   if(m=key.match(/^Permalink to "(.+)"$/))return 'Permalink to "'+translate(m[1])+'"'
   if(m=key.match(/^(\d{4})年(\d+)月(\d+)日(更新)?$/))return (m[4]?'Updated ':'')+['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][+m[2]-1]+' '+Number(m[3])+', '+m[1]
   if(m=key.match(/^([\d,]+(?:\s*\/\s*[\d,]+)?)\s*件$/))return m[1]+(m[1]==='1'?' result':' results')
   if(m=key.match(/^(.+?)\s*([→↗])$/))return translate(m[1])+' '+m[2]
   if(m=key.match(/^(.+?)\s+\|\s+([^ぁ-ヶ一-龯]*Bussei[^ぁ-ヶ一-龯]*)$/))return translate(m[1])+' | '+m[2]
   if(m=key.match(/^(.+?)（(Materials Project [\d.]+)）$/))return translate(m[1])+' ('+m[2]+')'
   if(m=key.match(/^(.+?)から ([,\d]+) 行を引き継ぎました。$/))return 'Imported '+m[2]+' rows from '+translate(m[1])+'.'
   if(m=key.match(/^(.+?) ・ 選択した ([,\d]+) 行$/))return translate(m[1])+' · '+m[2]+' selected rows'
   if(m=key.match(/^(.+?) — (.+)$/))return translate(m[1])+' — '+translate(m[2])
   missing(key)
   return key
 }
 function translate(s){
   // Latin-only headings and table cells may still use Japanese punctuation.
   if(!japanese.test(s)&&!['Favorite','DOI：'].includes(s.trim())){
     return s.replace(/(\S)（/g,'$1 (').replaceAll('（','(').replaceAll('）',')').replace(/、\s*/g,', ')
   }
   let key=normalize(s)
   let value=Object.hasOwn(dict,key)||key.startsWith('/ ')?phrase(key):pieces(key).map(phrase).join(' ')
   value=value.replace(/\s+([.,;])/g,'$1')
   return s.match(/^\s*/)[0]+value+s.match(/\s*$/)[0]
 }
 return translate
}
let articleLists={}
let currentOrigin=''
function configureArticles(lists,host){articleLists=lists;currentOrigin=host}
function hasEnglish(url){
 const list=articleLists[url.origin]
 return !list||!/^\/(?:focus|topic|calc|sys|data|elem|lab|exp|other)\//.test(url.pathname)||list.includes(url.pathname.replace(/\/$/,''))
}
// Resolve links against the original article before selecting a language.
// Otherwise e.g. ./md on /en/calc/aimd would point to a missing English page.
function sourceLink(href,page){
 if(!href)return href
 if(/^\.\.?\//.test(href)&&currentOrigin&&page){
   const base=page.replace(/^\/en\//,'/')
   const url=new URL(href,new URL(base,currentOrigin))
   if(url.origin===currentOrigin&&/^\/(?:calc|data|exp|sys|lab|elem|other)\//.test(url.pathname)&&!/\.[^/]+$/.test(url.pathname))
     return url.pathname+url.search+url.hash
 }
 // Only switch documentation sites with known English equivalents.
 if(/^https:\/\/(?:docs\.github\.com|nodejs\.org)\/ja(?:\/|$)/.test(href))return href.replace('/ja','/en')
 if(href.startsWith('https://developer.mozilla.org/ja/'))return href.replace('/ja/','/en-US/')
 if(href.startsWith('https://docs.python.org/ja/'))return href.replace('/ja/','/')
 if(href.startsWith('https://vitepress.dev/ja/'))return href.replace('/ja/','/')
 if(/^https:\/\/(?:support|developers)\.google\.com\//.test(href))return href.replace(/([?&])hl=ja(?=&|#|$)/,'$1hl=en')
 if(href.startsWith('https://www.jstage.jst.go.jp/article/'))return href.replace('/-char/ja/','/-char/en/')
 return href
}

function localizeLink(href,page){
 href=sourceLink(href,page)
 if(!href||!/^\/(?!\/)|^https:\/\/(?:(?:notes|review|tools|ai|llm|jobs|statics|features)\.)?bussei\.jp(?:\/|$)/i.test(href))return href
 const url=new URL(href,currentOrigin||'https://bussei.jp')
 if(!hasEnglish(url))return href
 if(/^\/(?:en|images|assets|thermo|downloads|figures)(\/|$)|\.[a-z0-9]{1,8}$/i.test(url.pathname))return href
 return (href.startsWith('/')?'':url.origin)+'/en'+url.pathname+url.search+url.hash
}

function searchNotes(index,query){
 const fold=s=>s.normalize('NFKC').toLowerCase().replace(/[‐‑‒–—−-]+/g,' ').replace(/\s+/g,' ').trim()
 const phrase=fold(query)
 if(!phrase)return index.slice(0,40)
 const words=phrase.split(' ')
 // Prefer a technical term as a phrase. Keep an all-words fallback for
 // queries such as "Windows supercell" that span separate sections.
 const exact=new RegExp('(?:^|[^\\p{L}\\p{N}])'+phrase.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'s?(?=$|[^\\p{L}\\p{N}])','u')
 const matches=[],fallback=[]
 for(const row of index){
   const title=fold(row[1])
   const body=fold(row[2]||'')
   const text=title+' '+body
   if(!words.every(word=>text.includes(word)))continue
   const heading=(row[3]||[]).some(h=>exact.test(fold(h)))
   const score=title===phrase?6:exact.test(title)?5:heading?4:exact.test(body)?3:
     words.every(w=>title.includes(w))?2:words.some(w=>title.includes(w))?1:0
   const bucket=score>=3?matches:fallback
   bucket.push({row,score})
 }
 return (matches.length?matches:fallback).sort((a,b)=>b.score-a.score).slice(0,40).map(hit=>hit.row)
}

// exports
export {needsEnglish,searchNotes,configureArticles,hasEnglish,makeEnglish,localizeLink,japanese,normalize}
