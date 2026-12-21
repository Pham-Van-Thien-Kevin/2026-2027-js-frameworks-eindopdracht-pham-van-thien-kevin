<script setup lang="ts">
import type { InfoItem } from '@/types/ui'

defineProps<{
  items: InfoItem[]
}>()
</script>

<template>
  <div class="accordion">
    <details v-for="item in items" :key="item.title" class="accordion__item">
      <summary class="accordion__summary">
        <h3 class="accordion__title">{{ item.title }}</h3>
      </summary>
      <ul class="accordion__content">
        <li v-for="line in item.lines" :key="line">{{ line }}</li>
      </ul>
    </details>
  </div>
</template>

<style scoped>
.accordion {
  border-top: var(--border);
}

.accordion__item {
  border-bottom: var(--border);
}

.accordion__summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-block: var(--space-4);
  list-style: none;
  cursor: pointer;
}

.accordion__summary::-webkit-details-marker {
  display: none;
}

.accordion__summary::after {
  content: '+';
  font-size: var(--text-lg);
  color: var(--accent);
  transition: transform var(--duration) var(--ease);
}

.accordion__item[open] .accordion__summary::after {
  transform: rotate(45deg);
}

.accordion__title {
  font-family: var(--font-body);
  font-size: var(--text-base);
  font-weight: var(--weight-regular);
  letter-spacing: normal;
}

.accordion__content {
  display: grid;
  gap: var(--space-2);
  padding: 0 0 var(--space-4);
  list-style: none;
  color: var(--muted);
}
</style>
