<script setup lang="ts">
const emit = defineEmits<{
  reset: []
}>()

function onReset() {
  emit('reset')
}
</script>

<template>
  <div class="empty">
    <p class="empty__eyebrow label">No matches</p>
    <h3 class="empty__title">Nothing in the collection fits these filters.</h3>
    <p class="empty__text">Widen the price range or clear your search to see every chair again.</p>
    <button type="button" class="button" @click="onReset">Reset filters</button>
  </div>
</template>

<style scoped>
.empty {
  display: grid;
  justify-items: center;
  gap: var(--space-3);
  padding: var(--space-8) var(--space-4);
  border-block: var(--border);
  text-align: center;
}

.empty__eyebrow {
  color: var(--accent);
}

.empty__title {
  font-size: var(--text-xl);
  max-width: 28ch;
}

.empty__text {
  max-width: 44ch;
  margin-bottom: var(--space-3);
  color: var(--muted);
}
</style>
