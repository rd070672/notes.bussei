import { h } from 'vue'
import type { Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import ArticleFavorite from './components/ArticleFavorite.vue'
import PageScroll from './components/PageScroll.vue'
import ArticleFooter from './components/ArticleFooter.vue'
import RelatedReading from './components/RelatedReading.vue'
import './style.css'

import Bussei from './Bussei.vue'
import './accent.css'
import './brand.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('ArticleFavorite', ArticleFavorite)
    app.component('RelatedReading', RelatedReading)
  },
  Layout: () => h(DefaultTheme.Layout, null, {
      'layout-top': () => h(Bussei, {area:'top'}),
      'not-found': () => h(Bussei, {area:'404'}),
      'doc-before': () => h(Bussei, {area:'trail'}),
      'doc-after': () => h(Bussei, {area:'related'}),
      'page-bottom': () => h(Bussei, {area:'related'}),
    'layout-bottom': () => h(PageScroll),
    'doc-footer-before': () => h(ArticleFooter)
  })
} satisfies Theme
