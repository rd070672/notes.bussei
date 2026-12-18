<script setup lang="ts">
defineProps<{ active: boolean; count?: number | null; articleTitle?: string }>()
</script>

<template>
  <button
    type="button" class="favorite-button" :class="{ compact: articleTitle }"
    :aria-pressed="active"
    :aria-label="articleTitle ? articleTitle + 'をお気に入りから外す' : 'いいね' + (count == null ? '' : ' ' + count + '件')"
    :title="active ? 'お気に入りから外す' : 'いいねしてお気に入りに追加'"
  >
    <svg width="19" height="19" viewBox="0 0 24 24" stroke="currentColor"
      stroke-width="1.8" stroke-linejoin="round" :fill="active ? 'currentColor' : 'none'" aria-hidden="true">
      <path d="M12 21 3.8 13C-2 7.1 6.5-.8 12 5.5 17.5-.8 26 7.1 20.2 13Z" />
    </svg>
    <template v-if="!articleTitle">
      いいね <span aria-hidden="true">{{ count?.toLocaleString('ja-JP') ?? '—' }}</span>
    </template>
  </button>
</template>

<style scoped>
.favorite-button {
  --heart: #c2355a;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 0 16px;
  min-height: 44px;
  font-variant-numeric: tabular-nums;
  border: 1px solid var(--vp-c-divider);
  border-radius: 24px;
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
  font-size: 14px;
  font-weight: 600;
  line-height: 1.5;
}
:global(.dark .favorite-button) { --heart: #ff829e; }
svg { color: var(--heart); }
.compact {
  width: 44px;
  height: 44px;
  padding: 0;
  background: transparent;
  border-color: transparent;
}
.favorite-button:not(.compact)[aria-pressed="true"],
.favorite-button:hover, .favorite-button:focus-visible {
  border-color: #d65879;
}
.favorite-button:focus-visible { outline: 2px solid var(--vp-c-brand-1); outline-offset: 2px; }
</style>
