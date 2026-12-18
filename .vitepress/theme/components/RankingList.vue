<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useData, withBase } from 'vitepress'

type Article = { link: string; text: string; field: string }
type Snapshot = { updatedAt: string; partial: boolean; counts: Record<string, number> }
const { frontmatter } = useData()
const articles: Article[] = frontmatter.value.articles
const snapshot = ref<Snapshot | null>(null)
const failed = ref(false)

async function load() {
  failed.value = false
  try {
    const res = await fetch(withBase('/ranking.json'), { cache: 'no-store' })
    if (!res.ok) throw new Error()
    const data = await res.json()
    if (!data.counts || !Number.isFinite(Date.parse(data.updatedAt))) throw new Error()
    snapshot.value = data
  } catch {
    failed.value = true
  }
}
onMounted(load)

const rows = computed(() => {
  const counts = snapshot.value?.counts ?? {}
  const sorted = articles.map(article => ({ ...article, count: counts[article.link] }))
    .filter(article => Number.isSafeInteger(article.count) && article.count > 0)
    .sort((a, b) => b.count - a.count)
  let rank = 0
  return sorted.map((article, index) => {
    if (article.count !== sorted[index - 1]?.count) rank = index + 1
    return { ...article, rank }
  })
})
</script>

<template>
  <section class="ranking" aria-label="いいね数の順位">
    <p v-if="failed" role="alert">
      集計結果を取得できませんでした。<button @click="load">再読み込み</button>
    </p>
    <p v-else-if="!snapshot" role="status">集計結果を読み込んでいます。</p>
    <template v-else>
      <p class="summary">
        <time :datetime="snapshot.updatedAt">{{ new Date(snapshot.updatedAt).toLocaleString('ja-JP', {
          timeZone: 'Asia/Tokyo', dateStyle: 'medium', timeStyle: 'short'
        }) }}</time> 集計（日本時間）
      </p>
      <p v-if="snapshot.partial" role="status">一部の記事は最新の件数を取得できませんでした。前回の集計がある場合はその値を使用しています。</p>
      <ol v-if="rows.length">
        <li v-for="{ link, text, field, count, rank } in rows" :key="link">
          <span class="rank" :class="{ top: rank <= 3 }">{{ rank }}位</span>
          <div>
            <span class="field">{{ field }}</span>
            <a :href="withBase(link)">{{ text }}</a>
          </div>
          <span class="count"><span aria-hidden="true">♥</span> {{ count.toLocaleString('ja-JP') }}<span class="visually-hidden">いいね</span></span>
        </li>
      </ol>
      <div v-else class="empty">
        <p>{{ snapshot.partial ? '現在、表示できる集計結果はありません。' : '前回の集計時点で「いいね」が付いた記事はありません。' }}</p>
        <a :href="withBase('/#最新記事')">最新記事を見る →</a>
      </div>
    </template>
  </section>
</template>

<style scoped>
.summary, .field { color: var(--vp-c-text-2); font-size: 14px; }
.ranking ol {
  padding: 0;
  list-style: none;
  border-top: 2px solid var(--vp-c-brand-1);
}
.ranking li {
  display: grid;
  grid-template-columns: 3.5em minmax(0, 1fr) auto;
  gap: 12px;
  align-items: center;
  margin: 0;
  padding: 16px 0;
  border-bottom: 1px solid var(--vp-c-divider);
  font-variant-numeric: tabular-nums;
}
.rank { text-align: center; font-weight: 600; color: var(--vp-c-text-2); }
.top {
  padding: 4px 0;
  border-radius: 6px;
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
}
.count { white-space: nowrap; font-weight: 600; }
.count span:first-child { color: #c2355a; }
:global(.dark .ranking .count span:first-child) { color: #ff829e; }
.ranking li a {
  display: block;
  overflow-wrap: anywhere;
  color: var(--vp-c-text-1);
  font-weight: 600;
  text-decoration: none;
}
.ranking li a:hover, .ranking li a:focus-visible, button {
  color: var(--vp-c-brand-1);
  text-decoration: underline;
  text-underline-offset: 4px;
}
.empty {
  margin: 24px 0;
  padding: 20px;
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
}
.empty p { margin: 0 0 12px; }
</style>
