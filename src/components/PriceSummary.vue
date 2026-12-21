<script setup lang="ts">
import { computed } from 'vue'
import type { PriceBreakdown } from '@/types/ui'
import { formatPrice, formatPriceDelta, pluralize } from '@/utils/format'

const props = defineProps<{
  breakdown: PriceBreakdown
}>()

const basePrice = computed(() => formatPrice(props.breakdown.basePrice, props.breakdown.currency))
const total = computed(() => formatPrice(props.breakdown.total, props.breakdown.currency))

const lines = computed(() =>
  props.breakdown.lines.map((line) => ({
    label: line.label,
    amount: formatPriceDelta(line.amount, props.breakdown.currency),
  })),
)

const shippingNote = computed(() => {
  const { shippingCost, shippingDays, currency } = props.breakdown
  const cost =
    shippingCost === 0 ? 'Free shipping' : `Shipping ${formatPrice(shippingCost, currency)}`
  return `${cost}, delivered within ${pluralize(shippingDays, 'working day', 'working days')}.`
})
</script>

<template>
  <div class="summary">
    <dl class="summary__list">
      <div class="summary__row">
        <dt>Base price</dt>
        <dd>{{ basePrice }}</dd>
      </div>
      <div v-for="line in lines" :key="line.label" class="summary__row">
        <dt>{{ line.label }}</dt>
        <dd>{{ line.amount }}</dd>
      </div>
      <div class="summary__row summary__row--total">
        <dt>Total</dt>
        <dd>{{ total }}</dd>
      </div>
    </dl>
    <p class="summary__shipping">{{ shippingNote }}</p>
  </div>
</template>

<style scoped>
.summary {
  display: grid;
  gap: var(--space-3);
  padding: var(--space-4);
  background-color: var(--surface);
}

.summary__row {
  display: flex;
  justify-content: space-between;
  gap: var(--space-3);
  padding-block: var(--space-1);
  font-size: var(--text-sm);
}

.summary__row dd {
  margin: 0;
  font-variant-numeric: tabular-nums;
}

.summary__row--total {
  margin-top: var(--space-2);
  padding-top: var(--space-3);
  border-top: var(--border);
  font-size: var(--text-lg);
  font-weight: var(--weight-medium);
}

.summary__shipping {
  font-size: var(--text-sm);
  color: var(--muted);
}
</style>
