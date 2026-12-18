<script setup lang="ts">
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'
import { useFavorites } from '../favorites'
import FavoriteButton from './FavoriteButton.vue'

type Article = { link: string; text: string; field: string }
const { frontmatter } = useData()
const articles: Article[] = frontmatter.value.articles
const { saved, ready, error, setFavorite } = useFavorites(articles.map(a => a.link))
const favorites = computed(() => articles.flatMap(article => {
  const time = saved.value.get(article.link)
  return time ? [{ ...article, time }] : []
}).sort((a, b) => b.time - a.time))
</script>

<template>
  <section class="favorites" aria-label="保存した記事">
    <p v-if="error" role="alert">{{ error }}</p>
    <template v-if="ready">
      <p v-if="favorites.length" class="summary" role="status">{{ favorites.length }}件　登録が新しい順</p>
      <ul v-if="favorites.length">
        <li v-for="{ link, text, field, time } in favorites" :key="link">
          <div>
            <span class="field">{{ field }}</span>
            <time :datetime="new Date(time).toISOString()">{{ new Date(time).toLocaleDateString('ja-JP') }} 登録</time>
            <a :href="withBase(link)">{{ text }}</a>
          </div>
          <FavoriteButton active :article-title="text" @click="setFavorite(link, false)" />
        </li>
      </ul>
      <div v-else class="empty">
        <p role="status">まだお気に入りはありません。<br>タイトル下か記事の末尾で「♡ いいね」を押すと、ここに表示されます。</p>
        <a :href="withBase('/#最新記事')">最新記事を見る →</a>
      </div>
      <p class="note">お気に入りはこのブラウザに保存されます。サイトデータを消去すると一覧も消えます。</p>
    </template>
  </section>
</template>

<style scoped>
.favorites .summary, .note, time {
  color: var(--vp-c-text-2);
  font-size: 14px;
}
.favorites ul {
  padding: 0;
  list-style: none;
  border-top: 1px solid var(--vp-c-divider);
}
.favorites li {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 12px;
  align-items: center;
  margin: 0;
  padding: 16px 0;
  border-bottom: 1px solid var(--vp-c-divider);
}
.field {
  display: inline-block;
  margin-right: 12px;
  padding: 0 9px;
  border-radius: 5px;
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  font-size: 13px;
  font-weight: 600;
}
.favorites li a {
  display: block;
  margin-top: 6px;
  overflow-wrap: anywhere;
  color: var(--vp-c-text-1);
  font-weight: 600;
  text-decoration: none;
}
.favorites li a:hover, .favorites li a:focus-visible {
  color: var(--vp-c-brand-1);
  text-decoration: underline;
  text-underline-offset: 4px;
}
.empty {
  margin: 24px 0;
  padding: 22px;
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
}
.empty p { margin: 0 0 12px; }
</style>
