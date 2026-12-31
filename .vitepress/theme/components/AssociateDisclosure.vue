<script setup lang="ts">
import { useData } from 'vitepress'
import { disclosure } from '../books'

const { page, frontmatter } = useData()
</script>

<template>
  <p v-if="!page.relativePath.startsWith('en/') && (frontmatter.hasBookTip || frontmatter.relatedBooks?.length)"
     class="associate-disclosure">{{ disclosure }}</p>
</template>
