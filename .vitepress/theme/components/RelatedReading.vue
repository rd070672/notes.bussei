<script setup lang="ts">
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'

const props = defineProps<{ href?: string }>()
const { frontmatter } = useData()
const related = computed(() => {
  const card = frontmatter.value.relatedReading
  return props.href ? card?.inline?.[props.href] : card
})
</script>

<template>
  <aside v-if="related" class="article-reference" :class="{ 'related-reading': !href }" aria-label="関連記事">
    <p>関連記事</p>
    <p><a :href="withBase(related.link)">{{ related.title }}</a></p>
    <p v-if="related.note">{{ related.note }}</p>
  </aside>
  <aside v-if="!href && frontmatter.practice?.length" class="article-reference practice">
    <p v-for="item in frontmatter.practice" :key="item.href">
      <a :href="item.href"><strong>{{ item.site }}</strong>　{{ item.title }}</a>
    </p>
  </aside>
</template>
<style scoped>
.practice strong { white-space: nowrap }
.practice p { margin: .4rem 0 }
</style>
