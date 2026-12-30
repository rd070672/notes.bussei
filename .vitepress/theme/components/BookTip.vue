<script setup lang="ts">
import RelatedBooks from './RelatedBooks.vue'

defineProps<{ asin: string, title: string }>()
</script>

<template>
  <RelatedBooks :item="{ asin, title }" />
</template>
