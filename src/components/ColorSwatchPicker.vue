<script setup lang="ts">
import { computed, useId } from 'vue'
import { hasStock } from '@/composables/useChairs'
import type { ColorScheme } from '@/types/chair'

const props = defineProps<{
  schemes: ColorScheme[]
  modelValue: string | null
}>()

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

const groupName = useId()

const swatches = computed(() =>
  props.schemes.map((scheme) => ({
    name: scheme.name,
    available: hasStock(scheme),
    checked: scheme.name === props.modelValue,
    style: { '--swatch-main': scheme.main, '--swatch-accent': scheme.accent },
  })),
)

const selectedLabel = computed(() => props.modelValue ?? 'No color available')

function onSelect(name: string) {
  emit('update:modelValue', name)
}
</script>

<template>
  <fieldset class="picker">
    <legend class="picker__legend">
      <span class="label">Color</span>
      <span class="picker__value">{{ selectedLabel }}</span>
    </legend>
    <ul class="swatches">
      <li v-for="swatch in swatches" :key="swatch.name">
        <label
          class="swatch"
          :class="{ 'swatch--sold-out': !swatch.available }"
          :style="swatch.style"
        >
          <input
            class="visually-hidden"
            type="radio"
            :name="groupName"
            :value="swatch.name"
            :checked="swatch.checked"
            :disabled="!swatch.available"
            @change="onSelect(swatch.name)"
          />
          <span class="swatch__chip" aria-hidden="true"></span>
          <span class="swatch__name">{{ swatch.name }}</span>
          <span v-if="!swatch.available" class="swatch__note">Sold out</span>
        </label>
      </li>
    </ul>
  </fieldset>
</template>

<style scoped>
.picker {
  display: grid;
  gap: var(--space-3);
  padding: 0;
  border: 0;
}

.picker__legend {
  display: flex;
  gap: var(--space-3);
  align-items: baseline;
  margin-bottom: var(--space-3);
  padding: 0;
}

.picker__legend .label {
  color: var(--muted);
}

.swatches {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-4);
}

.swatch {
  display: grid;
  justify-items: center;
  gap: var(--space-2);
  min-width: var(--space-7);
  font-size: var(--text-xs);
  text-align: center;
  cursor: pointer;
}

.swatch__chip {
  width: var(--space-6);
  height: var(--space-6);
  border: var(--border);
  border-radius: 50%;
  background: linear-gradient(135deg, var(--swatch-main) 50%, var(--swatch-accent) 50%);
  transition: box-shadow var(--duration) var(--ease);
}

.swatch:has(input:checked) .swatch__chip {
  box-shadow:
    0 0 0 var(--space-1) var(--bg),
    0 0 0 calc(var(--space-1) + 1px) var(--swatch-accent);
}

.swatch:has(input:focus-visible) .swatch__chip {
  outline: 1px solid var(--accent);
  outline-offset: var(--space-2);
}

.swatch--sold-out {
  color: var(--muted);
  cursor: not-allowed;
}

.swatch--sold-out .swatch__chip {
  opacity: var(--opacity-disabled);
  background:
    linear-gradient(
      to top right,
      transparent 48%,
      var(--text) 48%,
      var(--text) 52%,
      transparent 52%
    ),
    linear-gradient(135deg, var(--swatch-main) 50%, var(--swatch-accent) 50%);
}

.swatch__note {
  margin-top: calc(-1 * var(--space-2));
  color: var(--muted);
}
</style>
