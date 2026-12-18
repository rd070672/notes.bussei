<script setup lang="ts">
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'
import { useArticleFavorite } from '../useArticleFavorite'
import FavoriteButton from './FavoriteButton.vue'

const props = defineProps<{ link: string; position: 'top' | 'bottom' }>()
const { active, count, error, notice, toggle } = useArticleFavorite(props.link)
const { frontmatter } = useData()
const written = computed(() => frontmatter.value.writtenOn)
const updated = computed(() => frontmatter.value.updatedAt && new Date(frontmatter.value.updatedAt))
</script>

<template>
  <div v-if="position === 'top'" class="article-date article-meta">
    <span v-if="written">
      執筆日 <time :datetime="written">{{ new Date(written).toLocaleDateString('ja-JP', {
        dateStyle: 'long', timeZone: 'Asia/Tokyo'
      }) }}</time>
    </span>
    <a class="share-x no-icon" :href="frontmatter.shareUrl" target="_blank"
      rel="noopener noreferrer" aria-label="Xで共有（新しいタブで開く）">
      <span class="vpi-social-x" aria-hidden="true"></span>で共有
    </a>
  </div>
  <div class="article-favorite">
    <FavoriteButton :active="active" :count="count" @click="toggle" />
    <a v-if="active" :href="withBase('/favorites')">お気に入りを見る</a>
    <span v-if="error" role="alert">{{ error }}</span>
    <span v-else-if="notice" role="status">{{ notice }}</span>
  </div>
  <div v-if="position === 'bottom' && updated" class="article-date">
    最終更新 <time :datetime="updated.toISOString()">{{ updated.toLocaleString('ja-JP', {
      dateStyle: 'long', timeStyle: 'medium', timeZone: 'Asia/Tokyo'
    }) }}</time>
  </div>
</template>

<style scoped>
.article-date {
  margin-top: 12px;
  font-size: 14px;
  line-height: 1.6;
  color: var(--vp-c-text-2);
}
.article-meta {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}
.article-meta .share-x {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-left: auto;
  padding: 0 15px;
  min-height: 30px;
  border: 1px solid #45494e;
  border-radius: 999px;
  background: #0f1012;
  color: #fff;
  font-size: 12px;
  font-weight: 600;
  text-decoration: none;
  white-space: nowrap;
}
.share-x .vpi-social-x { width: 13px; height: 13px; }
.article-meta .share-x:hover { background: #2a2d31; color: #fff; }
.share-x:focus-visible { outline: 2px solid var(--vp-c-brand-1); outline-offset: 3px; }
.article-date + .article-favorite { margin: 8px 0 16px; }
.article-favorite:has(+ .article-date) { margin-bottom: 8px; }
.article-favorite + .article-date { margin-top: 0; }
.article-favorite {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px 12px;
  font-size: 14px;
}
.article-favorite a {
  color: var(--vp-c-brand-1);
  font-weight: 600;
}
</style>
