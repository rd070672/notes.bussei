<script setup lang="ts">
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'
import { bookUrl, disclosure } from '../books'

type Book = {
  asin: string
  title: string
  edition?: string
  cover?: string
  credit?: string
}
const { frontmatter, page } = useData()
const books = computed<Book[]>(() => frontmatter.value.relatedBooks ?? [])
</script>

<template>
  <section v-if="books.length && !page.relativePath.startsWith('en/')" class="related-books" aria-labelledby="related-books-title">
    <h2 id="related-books-title">関連書籍 <span>広告</span></h2>
    <p class="credit">{{ disclosure }}</p>
    <ul>
      <li v-for="book in books" :key="book.asin">
        <a
          :href="bookUrl(book.asin)"
          :aria-label="`${book.title}${book.edition ?? ''}をAmazonで見る`"
          target="_blank" rel="sponsored noopener"
        >
          <img v-if="book.cover" :src="withBase(book.cover)" alt="" loading="lazy" width="80" height="115">
          <div class="details">
            <h3>{{ book.title }} <span v-if="book.edition">{{ book.edition }}</span></h3>
            <p v-if="book.credit" class="credit">{{ book.credit }}</p>
          </div>
          <span class="amazon">Amazonで見る <span aria-hidden="true">↗</span></span>
        </a>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.related-books {
  container-type: inline-size;
  margin-bottom: 32px;
  padding: 20px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background: var(--vp-c-bg);
}
h2, h3 {
  font-weight: 600;
  line-height: 1.6;
}
h2 {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 18px;
}
h2 span {
  padding: 0 6px;
  border: 1px solid var(--vp-c-border);
  border-radius: 4px;
  font-size: 12px;
  color: var(--vp-c-text-2);
}
li {
  padding-top: 16px;
}
li:not(:last-child) {
  padding-bottom: 16px;
  border-bottom: 1px solid var(--vp-c-divider);
}
a {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  border-radius: 6px;
  color: inherit;
}
img {
  grid-column: 1;
  margin-right: 18px;
  width: 80px;
  height: auto;
  box-shadow: 0 1px 5px rgb(0 0 0 / 18%);
}
.details {
  grid-column: 2;
}
h3 {
  word-break: keep-all;
  overflow-wrap: anywhere;
}
h3 span {
  white-space: nowrap;
}
.credit {
  margin-top: 2px;
  font-size: 13px;
  color: var(--vp-c-text-2);
  line-height: 1.7;
}
.amazon {
  grid-column: 3;
  margin-left: 18px;
  padding: 8px 12px;
  border-radius: 8px;
  font-size: 14px;
  line-height: 24px;
  font-weight: 600;
  color: var(--vp-button-brand-text);
  background: var(--vp-button-brand-bg);
  white-space: nowrap;
}
a:hover .amazon, a:focus-visible .amazon {
  background: var(--vp-button-brand-hover-bg);
}
@container (max-width: 555px) {
  a {
    grid-template-columns: auto minmax(0, 1fr);
    align-items: start;
  }
  img {
    width: 60px;
    margin-right: 14px;
    grid-row: 1 / 3;
  }
  .amazon {
    grid-column: 2;
    justify-self: start;
    margin: 10px 0 0;
    padding: 5px 12px;
  }
}
</style>
