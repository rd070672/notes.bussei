<script setup lang="ts">
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'
import { bookCoverUrl, bookUrl } from '../books'

type Book = { asin: string, title: string, edition?: string, credit?: string, cover?: string }
const props = defineProps<{ item?: Book }>()
const { frontmatter, page } = useData()
const books = computed<Book[]>(() => props.item ? [props.item] : frontmatter.value.relatedBooks ?? [])

function label(book: Book) {
  const author = book.credit?.split(/\s+著/)[0]
  const title = author ? `${author}『${book.title}』` : book.title
  return title + (book.edition ?? '')
}

// Also check images that finished loading before hydration.
function checkCover(image: unknown) {
  if (image instanceof HTMLImageElement && image.complete) {
    image.hidden = image.naturalWidth <= 1 || image.naturalHeight <= 1
  }
}
</script>

<template>
  <aside v-if="books.length && !page.relativePath.startsWith('en/')" class="book-tip">
    <div v-if="books.length > 1" class="heading">関連書籍</div>
    <a v-for="book in books" :key="book.asin" :href="bookUrl(book.asin)"
       class="volume" target="_blank" rel="sponsored noopener"
       :aria-label="`Amazonで見る（広告） ${label(book)}`">
      <img :ref="checkCover" :src="book.cover ? withBase(book.cover) : bookCoverUrl(book.asin)"
           width="93" height="132" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer"
           @load="checkCover($event.target)" @error="checkCover($event.target)">
      <div class="details">
        <div v-if="books.length === 1" class="heading">関連書籍</div>
        <div>{{ label(book) }}</div>
        <div class="book-action">
          <span class="amazon">Amazonで見る <span aria-hidden="true">↗</span></span>
          <span class="ad">広告</span>
        </div>
      </div>
    </a>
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
.book-tip > .heading { margin-bottom: 8px; }
.book-tip a.volume {
  display: flex;
  align-items: center;
  gap: 14px;
  width: fit-content;
  max-width: 100%;
  color: inherit;
  font-weight: 400;
  text-decoration: none;
}
.book-tip a.volume::after, .volume img[hidden] { display: none; }
.volume + .volume { margin-top: 14px; }
.volume img {
  flex: none;
  width: 93px;
  height: 132px;
  object-fit: contain;
  filter: drop-shadow(0 1px 2px rgb(0 0 0 / 16%));
}
.details { min-width: 0; }
.book-action { display: flex; align-items: center; flex-wrap: wrap; gap: 0 8px; }
.amazon { color: var(--vp-c-brand-1); font-weight: 500; white-space: nowrap; }
.volume:hover .amazon, .volume:focus-visible .amazon { text-decoration: underline; }
@media (max-width: 480px) {
  .book-tip { padding-left: 10px; }
  .book-tip a.volume { gap: 10px; }
  .volume img { width: 75px; height: 107px; }
}
.ad {
  padding: 1px 6px;
  border-radius: 4px;
  background: var(--vp-c-default-soft);
  color: var(--vp-c-text-1);
  font-size: 12px;
  line-height: 1.5;
}
</style>
