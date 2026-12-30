<script setup lang="ts">
import { useData } from 'vitepress'
import { bookUrl, disclosure } from '../books'

defineProps<{ asin: string, title: string }>()
const { page } = useData()
</script>

<template>
  <aside v-if="!page.relativePath.startsWith('en/')" class="book-tip">
    <div class="heading"><span>広告</span> 関連書籍</div>
    <a :href="bookUrl(asin)" target="_blank" rel="sponsored noopener">{{ title }} <span>Amazon.co.jp</span></a>
    <small>{{ disclosure }}</small>
  </aside>
</template>

<style scoped>
.book-tip {
  margin: 24px 0;
  padding: 14px 18px;
  border-left: 3px solid var(--vp-c-brand-1);
  border-radius: 0 8px 8px 0;
  background: var(--vp-c-bg-soft);
  font-size: 15px;
  line-height: 1.75;
  overflow-wrap: anywhere;
}
.heading, small {
  color: var(--vp-c-text-2);
  font-size: 13px;
}
.heading { margin-bottom: 6px; font-weight: 600; }
.heading span {
  margin-right: 5px;
  padding: 1px 5px;
  border: 1px solid var(--vp-c-border);
  border-radius: 4px;
  color: var(--vp-c-text-1);
}
.book-tip a { font-weight: 600; }
.book-tip a span { white-space: nowrap; font-size: 13px; }
small { display: block; margin-top: 6px; }
</style>
