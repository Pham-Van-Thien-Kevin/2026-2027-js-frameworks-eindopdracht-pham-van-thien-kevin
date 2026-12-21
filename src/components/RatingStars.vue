<script setup lang="ts">
import { computed } from 'vue'
import { LOCALE } from '@/config/site'

const MAX_RATING = 5
const PERCENT = 100
const STAR = '\u2605'

const props = defineProps<{
  rating: number
  count: number
}>()

const stars = STAR.repeat(MAX_RATING)
const fillWidth = computed(() => `${(props.rating / MAX_RATING) * PERCENT}%`)
const visibleText = computed(() => `${props.rating} (${props.count.toLocaleString(LOCALE)})`)
const accessibleText = computed(
  () => `Rated ${props.rating} out of ${MAX_RATING}, based on ${props.count} reviews`,
)
</script>

<template>
  <p class="rating">
    <span class="rating__stars" aria-hidden="true">
      <span class="rating__base">{{ stars }}</span>
      <span class="rating__fill" :style="{ width: fillWidth }">{{ stars }}</span>
    </span>
    <span class="rating__text" aria-hidden="true">{{ visibleText }}</span>
    <span class="visually-hidden">{{ accessibleText }}</span>
  </p>
</template>

<style scoped>
.rating {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  font-size: var(--text-sm);
  color: var(--muted);
}

.rating__stars {
  position: relative;
  display: inline-block;
  letter-spacing: var(--space-1);
  line-height: 1;
}

.rating__base {
  color: var(--line);
}

.rating__fill {
  position: absolute;
  inset: 0 auto 0 0;
  overflow: hidden;
  white-space: nowrap;
  color: var(--accent);
}
</style>
