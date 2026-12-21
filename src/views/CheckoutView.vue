<script setup lang="ts">
import { computed, nextTick, ref, useTemplateRef } from 'vue'
import CartItemList from '@/components/CartItemList.vue'
import CheckoutForm from '@/components/CheckoutForm.vue'
import { useCart } from '@/composables/useCart'
import { COLLECTION_HASH, CURRENCY } from '@/config/site'
import type { CheckoutForm as CheckoutFormValues } from '@/types/checkout'
import { formatPrice } from '@/utils/format'

const { items, subtotal, updateQuantity, removeItem, clearCart } = useCart()

const customerName = ref<string | null>(null)
const heading = useTemplateRef<HTMLHeadingElement>('heading')
const collectionRoute = { name: 'home', hash: COLLECTION_HASH }

const isPlaced = computed(() => customerName.value !== null)
const hasItems = computed(() => items.value.length > 0)
const headingText = computed(() => (isPlaced.value ? 'Thank you for your order' : 'Checkout'))
const subtotalLabel = computed(() => formatPrice(subtotal.value, CURRENCY))
const confirmation = computed(
  () => `Thanks, ${customerName.value}. This is a demo shop, so nothing was ordered or charged.`,
)

async function placeOrder(form: CheckoutFormValues) {
  customerName.value = form.name
  clearCart()
  await nextTick()
  heading.value?.focus()
}
</script>

<template>
  <section class="checkout container" aria-labelledby="checkout-heading">
    <h1 id="checkout-heading" ref="heading" class="checkout__heading" tabindex="-1">
      {{ headingText }}
    </h1>

    <div v-if="isPlaced" class="checkout__message">
      <p>{{ confirmation }}</p>
      <RouterLink :to="collectionRoute" class="button">Back to the collection</RouterLink>
    </div>

    <div v-else-if="hasItems" class="checkout__layout">
      <section class="checkout__details" aria-labelledby="details-heading">
        <h2 id="details-heading" class="checkout__subheading">Delivery details</h2>
        <CheckoutForm @submit="placeOrder" />
      </section>

      <section class="checkout__summary" aria-labelledby="summary-heading">
        <h2 id="summary-heading" class="checkout__subheading">Your order</h2>
        <CartItemList :items="items" @remove="removeItem" @update-quantity="updateQuantity" />
        <p class="checkout__subtotal">
          <span>Subtotal</span>
          <span>{{ subtotalLabel }}</span>
        </p>
        <p class="checkout__note">This is a demo shop: nothing will be ordered or charged.</p>
      </section>
    </div>

    <div v-else class="checkout__message">
      <p>Your cart is empty. Configure a chair to add it here.</p>
      <RouterLink :to="collectionRoute" class="button">Explore the collection</RouterLink>
    </div>
  </section>
</template>

<style scoped>
.checkout {
  display: grid;
  gap: var(--space-6);
  padding-block: var(--space-7) 0;
}

.checkout__heading {
  font-size: var(--text-2xl);
}

.checkout__heading:focus {
  outline: none;
}

.checkout__message {
  display: grid;
  justify-items: start;
  gap: var(--space-4);
  max-width: var(--measure);
  color: var(--muted);
}

.checkout__layout {
  display: grid;
  gap: var(--space-7);
}

.checkout__details,
.checkout__summary {
  display: grid;
  align-content: start;
  gap: var(--space-4);
}

.checkout__subheading {
  padding-bottom: var(--space-3);
  border-bottom: var(--border);
  font-size: var(--text-lg);
}

.checkout__subtotal {
  display: flex;
  justify-content: space-between;
  font-size: var(--text-lg);
  font-weight: var(--weight-medium);
  font-variant-numeric: tabular-nums;
}

.checkout__note {
  font-size: var(--text-sm);
  color: var(--muted);
}

@media (min-width: 64rem) {
  .checkout__layout {
    grid-template-columns: 3fr 2fr;
  }
}
</style>
