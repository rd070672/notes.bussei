<script setup lang="ts">
import { useData } from 'vitepress'
import { disclosure } from '../books'

const { page, frontmatter } = useData()
</script>

<template>
  <p v-if="!page.relativePath.startsWith('en/') && (frontmatter.hasBookTip || frontmatter.relatedBooks?.length)"
     class="associate-disclosure">{{ disclosure }}</p>
</template>

<style>
/* Notes owns the disclosure. The navigation below is shared by all sites. */
.associate-disclosure {
  position: relative;
  z-index: 1;
  margin: 32px 0 0;
  padding: 24px 16px 14px;
  border-top: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  text-align: center;
  font-size: 14px;
  line-height: 1.7;
  text-wrap: pretty;
}
.associate-disclosure + .site-links {
  margin-top: 0;
  padding-top: 0;
  border-top: 0;
}
</style>
