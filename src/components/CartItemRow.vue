<script setup lang="ts">
import { computed } from 'vue'
import ImageFrame from '@/components/ImageFrame.vue'
import QuantityStepper from '@/components/QuantityStepper.vue'
import { MAX_QUANTITY, MIN_QUANTITY } from '@/config/cart'
import { IMAGE_RATIO } from '@/config/images'
import type { CartItem } from '@/types/cart'
import { formatPrice } from '@/utils/format'

const props = defineProps<{
  item: CartItem
}>()

const emit = defineEmits<{
  remove: [key: string]
  'update-quantity': [key: string, quantity: number]
}>()

const configuration = computed(() => props.item.configuration.join(', '))
const lineTotal = computed(() =>
  formatPrice(props.item.unitPrice * props.item.quantity, props.item.currency),
)
const removeLabel = computed(() => `Remove ${props.item.name} from cart`)

function onRemove() {
  emit('remove', props.item.key)
}

function onQuantityChange(quantity: number) {
  emit('update-quantity', props.item.key, quantity)
}
</script>

<template>
  <article class="cart-item">
    <ImageFrame
      class="cart-item__image"
      :src="item.imageSrc"
      :alt="item.name"
      :ratio="IMAGE_RATIO.square"
    />
    <div class="cart-item__body">
      <p class="cart-item__brand label">{{ item.brand }}</p>
      <h3 class="cart-item__name">{{ item.name }}</h3>
      <p class="cart-item__configuration">{{ configuration }}</p>
      <div class="cart-item__meta">
        <QuantityStepper
          :quantity="item.quantity"
          :min="MIN_QUANTITY"
          :max="MAX_QUANTITY"
          :label="item.name"
          @change="onQuantityChange"
        />
        <span class="cart-item__price">{{ lineTotal }}</span>
      </div>
      <button type="button" class="cart-item__remove tap-target" :aria-label="removeLabel" @click="onRemove">
        Remove
      </button>
    </div>
  </article>
</template>

<style scoped>
.cart-item {
  display: grid;
  grid-template-columns: var(--space-8) 1fr;
  gap: var(--space-3);
  padding-block: var(--space-4);
  border-bottom: var(--border);
}

.cart-item__body {
  display: grid;
  align-content: start;
  gap: var(--space-1);
}

.cart-item__brand,
.cart-item__configuration {
  color: var(--muted);
}

.cart-item__name {
  font-size: var(--text-base);
  font-weight: var(--weight-regular);
  letter-spacing: normal;
}

.cart-item__configuration {
  font-size: var(--text-sm);
}

.cart-item__meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-block: var(--space-2);
  font-size: var(--text-sm);
}

.cart-item__price {
  font-variant-numeric: tabular-nums;
}

.cart-item__remove {
  justify-self: start;
  padding: 0;
  border: 0;
  background: none;
  color: var(--muted);
  font-size: var(--text-sm);
  text-decoration: underline;
  text-underline-offset: 0.3em;
  cursor: pointer;
}

.cart-item__remove:hover {
  color: var(--accent);
}
</style>
