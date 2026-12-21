<script setup lang="ts">
import ChairCard from '@/components/ChairCard.vue'
import type { Chair } from '@/types/chair'

const WIDE_INTERVAL = 5

defineProps<{
  chairs: Chair[]
}>()

function isWide(index: number): boolean {
  return index % WIDE_INTERVAL === 0
}
</script>

<template>
  <ul class="grid">
    <li
      v-for="(chair, index) in chairs"
      :key="chair.id"
      class="grid__item"
      :class="{ 'grid__item--wide': isWide(index) }"
    >
      <ChairCard :chair="chair" :wide="isWide(index)" />
    </li>
  </ul>
</template>

<style scoped>
.grid {
  display: grid;
  align-items: end;
  gap: var(--space-6) var(--space-4);
}

@media (min-width: 40rem) {
  .grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .grid__item--wide {
    grid-column: span 2;
  }
}

@media (min-width: 64rem) {
  .grid {
    grid-template-columns: repeat(3, 1fr);
    gap: var(--space-7) var(--space-5);
  }
}
</style>
