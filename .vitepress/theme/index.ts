import { h, onBeforeMount, onMounted, watch } from 'vue'
import { useRouter, useData } from 'vitepress'
import { loadArticleAds } from './article-ads.mjs'
import type { Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import ArticleFavorite from './components/ArticleFavorite.vue'
import PageScroll from './components/PageScroll.vue'
import ArticleFooter from './components/ArticleFooter.vue'
import AssociateDisclosure from './components/AssociateDisclosure.vue'
import BookTip from './components/BookTip.vue'
import RelatedReading from './components/RelatedReading.vue'
import './style.css'

import Bussei from './Bussei.vue'
import './accent.css'
import './brand.css'
import './english/english.css'

export default {
  extends: DefaultTheme,
  setup() {
    if (typeof window === 'undefined') return
    const { page } = useData()
    const router = useRouter()
    onMounted(() => watch(page, current => loadArticleAds(current, router, document, window.location),
      { immediate: true, flush: 'post' }))
    const locale = (window as any).__BUSSEI_EN__
    if (!locale) return
    onBeforeMount(() => locale.prepare())
    onMounted(() => locale.finish())
  },
  enhanceApp({ app }) {
    app.component('ArticleFavorite', ArticleFavorite)
    app.component('BookTip', BookTip)
    app.component('RelatedReading', RelatedReading)
  },
  Layout: () => h(DefaultTheme.Layout, null, {
      'layout-top': () => h(Bussei, {area:'top'}),
      'not-found': () => h(Bussei, {area:'404'}),
      'doc-before': () => h(Bussei, {area:'trail'}),
      'doc-after': () => h(Bussei, {area:'related'}),
      'page-bottom': () => h(Bussei, {area:'related'}),
    'layout-bottom': () => [h(AssociateDisclosure), h(Bussei, {area:'footer'}), h(PageScroll)],
    'doc-footer-before': () => h(ArticleFooter)
  })
} satisfies Theme
