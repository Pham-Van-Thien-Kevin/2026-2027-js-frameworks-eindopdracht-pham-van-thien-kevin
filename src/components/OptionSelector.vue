<script setup lang="ts">
import { computed, useId } from 'vue'
import type { SelectOption } from '@/types/ui'
import { formatPriceDelta } from '@/utils/format'

const props = defineProps<{
  label: string
  options: SelectOption[]
  modelValue: string | null
  currency: string
}>()

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

const SOLD_OUT_LABEL = 'Sold out'

const groupName = useId()

const items = computed(() =>
  props.options.map((option) => ({
    ...option,
    checked: option.value === props.modelValue,
    priceLabel: option.disabled
      ? SOLD_OUT_LABEL
      : formatPriceDelta(option.priceDelta, props.currency),
  })),
)

const selectedLabel = computed(() => props.modelValue ?? 'Not available')

function onSelect(value: string) {
  emit('update:modelValue', value)
}
</script>

<template>
  <fieldset class="selector">
    <legend class="selector__legend">
      <span class="label">{{ label }}</span>
      <span>{{ selectedLabel }}</span>
    </legend>
    <ul class="selector__options">
      <li v-for="item in items" :key="item.value">
        <label class="option" :class="{ 'option--disabled': item.disabled }">
          <input
            class="visually-hidden"
            type="radio"
            :name="groupName"
            :value="item.value"
            :checked="item.checked"
            :disabled="item.disabled"
            @change="onSelect(item.value)"
          />
          <span class="option__label">{{ item.label }}</span>
          <span v-if="item.detail" class="option__detail">{{ item.detail }}</span>
          <span class="option__price">{{ item.priceLabel }}</span>
        </label>
      </li>
    </ul>
  </fieldset>
</template>

<style scoped>
.selector {
  padding: 0;
  border: 0;
}

.selector__legend {
  display: flex;
  gap: var(--space-3);
  align-items: baseline;
  margin-bottom: var(--space-3);
  padding: 0;
}

.selector__legend .label {
  color: var(--muted);
}

.selector__options {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(var(--option-min-width), 1fr));
  gap: var(--space-2);
}

.option {
  display: grid;
  gap: var(--space-1);
  height: 100%;
  padding: var(--space-3);
  border: var(--border);
  border-radius: var(--radius);
  cursor: pointer;
  transition: border-color var(--duration) var(--ease);
}

.option:hover {
  border-color: var(--muted);
}

.option:has(input:checked) {
  border-color: var(--accent);
  box-shadow: inset 0 0 0 1px var(--accent);
}

.option:has(input:focus-visible) {
  outline: 1px solid var(--accent);
  outline-offset: var(--space-1);
}

.option__detail,
.option__price {
  font-size: var(--text-sm);
  color: var(--muted);
}

.option--disabled {
  color: var(--muted);
  border-style: dashed;
  cursor: not-allowed;
}
</style>
