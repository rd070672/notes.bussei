<script setup lang="ts">
import { computed } from 'vue'
import { useData } from 'vitepress'
import { bookUrl } from '../books'

type Book = { asin: string, title: string, edition?: string, credit?: string }
const props = defineProps<{ item?: Book }>()
const { frontmatter, page } = useData()
const books = computed<Book[]>(() => props.item ? [props.item] : frontmatter.value.relatedBooks ?? [])

function label(book: Book) {
  const author = book.credit?.split(/\s+著/)[0]
  const title = author ? `${author}『${book.title}』` : book.title
  return title + (book.edition ?? '')
}
</script>

<template>
  <aside v-if="books.length && !page.relativePath.startsWith('en/')" class="book-tip">
    <div class="heading">関連書籍</div>
    <div v-for="book in books" :key="book.asin" class="volume">
      <div>{{ label(book) }}</div>
      <div class="book-action">
        <a :href="bookUrl(book.asin)" target="_blank" rel="sponsored noopener"
           :aria-label="`Amazonで見る（広告） ${label(book)}`">Amazonで見る <span aria-hidden="true">↗</span></a>
        <span class="ad">広告</span>
      </div>
    </div>
  </aside>
</template>

<style scoped>
.book-tip {
  margin: 24px 0;
  padding-left: 14px;
  border-left: 3px solid var(--vp-c-divider);
  color: var(--vp-c-text-1);
  font-size: 15px;
  line-height: 1.75;
  overflow-wrap: anywhere;
}
.heading { font-weight: 600; }
.volume + .volume { margin-top: 10px; }
.book-action { display: flex; align-items: center; gap: 8px; }
.book-action a {
  color: var(--vp-c-brand-1);
  font-weight: 500;
  text-decoration: none;
}
.book-action a:hover, .book-action a:focus-visible { text-decoration: underline; }
.book-action a::after { display: none; }
.ad {
  padding: 1px 6px;
  border-radius: 4px;
  background: var(--vp-c-default-soft);
  color: var(--vp-c-text-1);
  font-size: 12px;
  line-height: 1.5;
}
</style>
