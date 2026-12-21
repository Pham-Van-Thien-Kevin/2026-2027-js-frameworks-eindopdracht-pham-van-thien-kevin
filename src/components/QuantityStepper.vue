<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  quantity: number
  min: number
  max: number
  label: string
}>()

const emit = defineEmits<{
  change: [quantity: number]
}>()

const groupLabel = computed(() => `Quantity of ${props.label}`)
const canDecrease = computed(() => props.quantity > props.min)
const canIncrease = computed(() => props.quantity < props.max)

function decrease() {
  emit('change', props.quantity - 1)
}

function increase() {
  emit('change', props.quantity + 1)
}
</script>

<template>
  <div class="stepper" role="group" :aria-label="groupLabel">
    <button
      type="button"
      class="icon-button stepper__button"
      aria-label="Decrease quantity"
      :disabled="!canDecrease"
      @click="decrease"
    >
      <svg class="icon-button__icon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5 12h14" />
      </svg>
    </button>
    <output class="stepper__value" aria-live="polite">{{ quantity }}</output>
    <button
      type="button"
      class="icon-button stepper__button"
      aria-label="Increase quantity"
      :disabled="!canIncrease"
      @click="increase"
    >
      <svg class="icon-button__icon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 5v14M5 12h14" />
      </svg>
    </button>
  </div>
</template>

<style scoped>
.stepper {
  display: inline-flex;
  align-items: center;
  border: var(--border);
  border-radius: var(--radius-pill);
}

.stepper__value {
  min-width: var(--space-4);
  text-align: center;
  font-variant-numeric: tabular-nums;
}

.stepper__button:disabled {
  opacity: var(--opacity-disabled);
  cursor: not-allowed;
}

.stepper__button:disabled:hover {
  color: var(--text);
}
</style>
