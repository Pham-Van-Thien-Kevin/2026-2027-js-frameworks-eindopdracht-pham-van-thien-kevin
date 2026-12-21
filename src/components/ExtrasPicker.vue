<script setup lang="ts">
import { computed } from 'vue'
import { hasStock } from '@/composables/useChairs'
import type { Extra } from '@/types/chair'
import { formatPriceDelta } from '@/utils/format'

const props = defineProps<{
  extras: Extra[]
  selected: string[]
  currency: string
}>()

const emit = defineEmits<{
  toggle: [name: string]
}>()

const SOLD_OUT_LABEL = 'Sold out'

const items = computed(() =>
  props.extras.map((extra) => ({
    name: extra.name,
    available: hasStock(extra),
    checked: props.selected.includes(extra.name),
    priceLabel: hasStock(extra) ? formatPriceDelta(extra.price, props.currency) : SOLD_OUT_LABEL,
  })),
)

function onToggle(name: string) {
  emit('toggle', name)
}
</script>

<template>
  <fieldset class="extras">
    <legend class="extras__legend label">Extras</legend>
    <ul class="extras__list">
      <li v-for="item in items" :key="item.name">
        <label class="extra" :class="{ 'extra--disabled': !item.available }">
          <input
            class="extra__checkbox"
            type="checkbox"
            :checked="item.checked"
            :disabled="!item.available"
            @change="onToggle(item.name)"
          />
          <span class="extra__name">{{ item.name }}</span>
          <span class="extra__price">{{ item.priceLabel }}</span>
        </label>
      </li>
    </ul>
  </fieldset>
</template>

<style scoped>
.extras {
  padding: 0;
  border: 0;
}

.extras__legend {
  margin-bottom: var(--space-3);
  padding: 0;
  color: var(--muted);
}

.extras__list {
  border-top: var(--border);
}

.extra {
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: var(--space-3);
  padding-block: var(--space-3);
  border-bottom: var(--border);
  cursor: pointer;
}

.extra__checkbox {
  width: var(--space-3);
  height: var(--space-3);
  accent-color: var(--accent);
}

.extra__price {
  font-size: var(--text-sm);
  color: var(--muted);
}

.extra--disabled {
  color: var(--muted);
  cursor: not-allowed;
}
</style>
