<script setup lang="ts">
import { computed } from 'vue'
import { pluralize } from '@/utils/format'

const props = defineProps<{
  count: number
}>()

const emit = defineEmits<{
  open: []
}>()

const label = computed(() => `Open cart, ${pluralize(props.count, 'item', 'items')}`)
const hasItems = computed(() => props.count > 0)

function onOpen() {
  emit('open')
}
</script>

<template>
  <button type="button" class="cart-button" :aria-label="label" @click="onOpen">
    <svg class="cart-button__icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M5 8h14l-1.2 12H6.2L5 8Z" />
      <path d="M9 8V6.5a3 3 0 0 1 6 0V8" />
    </svg>
    <span v-if="hasItems" class="cart-button__count" aria-hidden="true">{{ count }}</span>
  </button>
</template>

<style scoped>
.cart-button {
  position: relative;
  display: inline-grid;
  place-items: center;
  width: var(--tap-size);
  height: var(--tap-size);
  padding: 0;
  border: 0;
  background: none;
  color: var(--text);
  cursor: pointer;
  transition: color var(--duration) var(--ease);
}

.cart-button:hover {
  color: var(--accent);
}

.cart-button__icon {
  width: var(--space-4);
  height: var(--space-4);
  fill: none;
  stroke: currentColor;
  stroke-width: var(--icon-stroke);
}

.cart-button__count {
  position: absolute;
  top: 0;
  right: 0;
  display: grid;
  place-items: center;
  min-width: var(--space-3);
  height: var(--space-3);
  padding-inline: var(--space-1);
  border-radius: var(--space-3);
  background-color: var(--accent);
  color: var(--bg);
  font-size: var(--text-xs);
  font-variant-numeric: tabular-nums;
  line-height: 1;
}
</style>
