<script setup lang="ts">
import { useData } from 'vitepress'
import ArticleFavorite from './ArticleFavorite.vue'
import RelatedBooks from './RelatedBooks.vue'

const { frontmatter } = useData()
</script>

<template>
  <div v-if="frontmatter.articleLink" class="article-footer-meta">
    <ArticleFavorite :key="frontmatter.articleLink" :link="frontmatter.articleLink" position="bottom" />
  </div>
  <RelatedBooks />
</template>

<style>
/* 本文末尾の通常の余白を残し、段落の行高（28px）3行分を加える。 */
.article-page .VPDocFooter {
  margin-top: 16px;
  padding-top: calc(3 * 28px);
}
.article-footer-meta { padding-bottom: 8px; }
</style>
