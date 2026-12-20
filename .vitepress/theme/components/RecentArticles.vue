<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { useData, withBase } from 'vitepress'

type Article = { date: string; text: string; link: string; field: string }
type Field = { text: string; link: string }
const { frontmatter } = useData()
const articles = computed<Article[]>(() => frontmatter.value.recent.slice(0, 30))
const fields = computed<Field[]>(() => frontmatter.value.fields)
const selected = ref('')
const filtered = computed(() => articles.value.filter(a => !selected.value || selected.value === a.field))

const groups = computed(() => {
  const days = new Map<string, Article[]>()
  for (const article of filtered.value) {
    if (!days.has(article.date)) days.set(article.date, [])
    days.get(article.date)!.push(article)
  }
  return days
})
const fieldLink = computed(() => fields.value.find(f => f.text === selected.value)?.link)


// 同じハッシュへの再移動でも、スクロール前に最新記事を開き直す。
const recent = ref<HTMLDetailsElement>()
function openRecent(event: MouseEvent) {
  const link = (event.target as Element)?.closest('a')
  if (link && link.pathname === location.pathname &&
      ['最新記事', '新着記事', '最近の記事'].some(id => link.hash === '#' + encodeURIComponent(id))) {
    if (recent.value) recent.value.open = true
  }
}
onMounted(() => document.addEventListener('click', openRecent, true))
onUnmounted(() => document.removeEventListener('click', openRecent, true))
</script>

<template>
  <section class="start-here">
    <h2>初めての方へ <span>{{ frontmatter.articleCount }} 記事</span></h2>
    <ol>
      <li><a href="/calc/physical-constants">物理定数と単位系</a><span>量と単位を確認する</span></li>
      <li><a href="/calc/phase-diagram">平衡状態図の読み方</a><span>組成と相分率を読み取る</span></li>
      <li><a href="/exp/xrd">X線回折の基礎</a><span>実験で結晶相を調べる</span></li>
    </ol>
  </section>
  <section id="最近の記事" class="recent" aria-labelledby="最新記事">
    <details ref="recent" id="新着記事" open>
      <summary id="最新記事">最新記事</summary>
      <label class="filter">
        <select v-model="selected" aria-label="最新記事をカテゴリで絞り込む">
          <option value="">すべてのカテゴリ</option>
          <option v-for="field in fields" :key="field.text" :value="field.text">{{ field.text }}</option>
        </select>
      </label>
      <div v-if="selected" class="recent-state">
        <span role="status">{{ selected }}　{{ filtered.length }} / {{ articles.length }} 件を表示</span>
      </div>
      <div v-for="[date, items] in groups" :key="date" class="day">
        <time :datetime="date">記事更新 {{ date }}</time>
        <ul>
          <li v-for="article in items" :key="article.link">
            <button type="button" class="badge" :data-field="article.field"
              :aria-pressed="selected === article.field"
              :aria-label="selected === article.field ? '絞り込みを解除' : article.field + 'で絞り込む'"
              @click="selected = selected === article.field ? '' : article.field">
              {{ article.field }}
            </button>
            <a :href="withBase(article.link)">{{ article.text }}</a>
          </li>
        </ul>
      </div>
      <p v-if="!filtered.length && fieldLink" class="empty">
        このカテゴリの最新記事はありません。
        <a :href="withBase(fieldLink)">{{ selected }}の目次を見る</a>
      </p>
    </details>
  </section>
</template>

<style scoped>
.recent {
  position: relative;
  margin-top: 40px;
}
.recent, .recent details, .recent summary {
  scroll-margin-top: 90px;
}
.recent summary {
  font-weight: 600;
  line-height: 1.6;
  cursor: pointer;
}
.recent summary::marker, .recent summary:hover {
  color: var(--vp-c-brand-1);
}
.recent-state {
  margin-top: 10px;
  font-size: 14px;
  color: var(--vp-c-text-2);
}
.filter {
  position: absolute;
  top: 0;
  right: 0;
  font-size: 14px;
}
.filter select {
  appearance: none;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  border: 1px solid var(--vp-c-border);
  border-radius: 7px;
  padding: 4px 34px 4px 12px;
  line-height: 22px;
  cursor: pointer;
}
.filter::after {
  content: '';
  position: absolute;
  right: 14px;
  top: 10px;
  width: 7px;
  height: 7px;
  border-right: 1.5px solid var(--vp-c-text-2);
  border-bottom: 1.5px solid var(--vp-c-text-2);
  transform: rotate(45deg);
  pointer-events: none;
}
.day time {
  display: block;
  margin: 20px 0 2px;
  color: var(--vp-c-text-2);
  font-size: .85rem;
  font-weight: 500;
  line-height: 1.6;
  font-variant-numeric: tabular-nums;
}
.recent ul {
  padding: 0;
  margin: 0;
  list-style: none;
}
.recent .day li {
  display: grid;
  grid-template-columns: 8em minmax(0, 1fr);
  gap: .8em;
  align-items: start;
  margin: 0;
  padding: 8px 0;
}
.day li a {
  color: var(--vp-c-text-1);
  line-height: 1.8;
  text-wrap: pretty;
  text-decoration: none;
}
.day li a:hover, .day li a:focus-visible {
  color: var(--vp-c-brand-1);
  text-decoration: underline;
  text-underline-offset: .25em;
}
.badge {
  white-space: nowrap;
  margin-top: .2em;
  min-height: 1.95em;
  border: 1px solid var(--vp-c-divider);
  border-radius: 6px;
  background: var(--vp-c-default-soft);
  color: var(--vp-c-text-1);
  font-size: .77rem;
  font-weight: 650;
  line-height: 1.35;
  letter-spacing: .025em;
  text-wrap: balance;
}
.badge:hover, .badge:focus-visible {
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
}
.badge[aria-pressed="true"] {
  background: var(--vp-c-brand-1);
  color: var(--vp-c-bg);
}
.recent :is(button, select, a):focus-visible { outline: 2px solid var(--vp-c-brand-1); outline-offset: 3px; }
@media (min-width: 760px) {
  .day {
    display: grid;
    grid-template-columns: 164px minmax(0, 1fr);
    padding: 8px 0;
  }
  .day + .day { border-top: 1px solid var(--vp-c-divider); }
  .day time { margin: 0; padding-top: 8px; }
  .recent .day li { padding: 5px 0; }
}
@media (max-width: 600px) {
  .recent .day li { grid-template-columns: 7em minmax(0, 1fr); gap: .6em; }
  .badge { font-size: .72rem; }
  .filter select { font-size: 13px; padding-left: 8px; padding-right: 26px; }
}
html[lang=en] .recent .day li {grid-template-columns: minmax(0,1fr); gap:4px}
html[lang=en] .badge {justify-self:start; white-space:normal}
.start-here {margin:24px 0}
.start-here h2 {display:flex;align-items:baseline;justify-content:space-between;gap:10px;flex-wrap:wrap}
.start-here span {font-size:14px;color:var(--vp-c-text-2);font-weight:400;display:block}
.start-here ol {display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,210px),1fr));gap:14px;padding:0;counter-reset:step}
.start-here li {list-style:none;margin:0;padding:14px 16px;background:var(--vp-c-bg-soft);border-radius:8px;line-height:1.65;counter-increment:step}
.start-here li:before {content:counter(step) ". ";color:var(--vp-c-brand-1)}
</style>
