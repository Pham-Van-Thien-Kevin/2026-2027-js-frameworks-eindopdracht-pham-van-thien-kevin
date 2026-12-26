<script setup lang="ts">
import type { StatItem } from '@/types/ui'

defineProps<{
  stats: StatItem[]
}>()
</script>

<template>
  <dl class="stats">
    <div v-for="stat in stats" :key="stat.label" class="stats__item">
      <dt class="stats__label">{{ stat.label }}</dt>
      <dd class="stats__value">{{ stat.value }}</dd>
    </div>
  </dl>
</template>

<style scoped>
.stats {
  display: grid;
  grid-auto-columns: 1fr;
  grid-auto-flow: column;
  gap: var(--space-4);
}

.stats__item {
  display: flex;
  flex-direction: column-reverse;
  justify-content: flex-end;
  gap: var(--space-1);
}

.stats__label {
  font-size: var(--text-sm);
  color: var(--muted);
}

.stats__value {
  margin: 0;
  font-size: var(--text-lg);
  font-weight: var(--weight-light);
  font-variant-numeric: tabular-nums;
}

@media (min-width: 48rem) {
  .stats__value {
    font-size: var(--text-xl);
  }
}
</style>
