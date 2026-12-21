<script setup lang="ts">
import { computed } from 'vue'

type StockStatus = 'in-stock' | 'limited' | 'sold-out'

const LOW_STOCK_THRESHOLD = 10

const LABELS: Record<StockStatus, string> = {
  'in-stock': 'In stock',
  limited: 'Limited availability',
  'sold-out': 'Sold out',
}

const props = defineProps<{
  stock: number
}>()

const status = computed<StockStatus>(() => {
  if (props.stock <= 0) {
    return 'sold-out'
  }
  return props.stock <= LOW_STOCK_THRESHOLD ? 'limited' : 'in-stock'
})

const statusClass = computed(() => `stock--${status.value}`)
</script>

<template>
  <p class="stock label" :class="statusClass">{{ LABELS[status] }}</p>
</template>

<style scoped>
.stock {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  color: var(--muted);
}

.stock::before {
  content: '';
  width: var(--space-2);
  height: var(--space-2);
  border-radius: 50%;
  border: var(--border);
}

.stock--in-stock::before {
  background-color: var(--accent);
  border-color: var(--accent);
}

.stock--limited::before {
  background-color: var(--text);
  border-color: var(--text);
}
</style>
