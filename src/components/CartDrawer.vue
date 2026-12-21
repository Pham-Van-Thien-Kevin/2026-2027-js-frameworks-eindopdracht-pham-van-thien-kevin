<script setup lang="ts">
import { computed, useTemplateRef, watch } from 'vue'
import CartItemList from '@/components/CartItemList.vue'
import { CURRENCY } from '@/config/site'
import type { CartItem } from '@/types/cart'
import { formatPrice } from '@/utils/format'

const props = defineProps<{
  open: boolean
  items: CartItem[]
  subtotal: number
}>()

const emit = defineEmits<{
  close: []
  remove: [key: string]
  'update-quantity': [key: string, quantity: number]
}>()

const dialog = useTemplateRef<HTMLDialogElement>('dialog')

const hasItems = computed(() => props.items.length > 0)
const subtotalLabel = computed(() => formatPrice(props.subtotal, CURRENCY))
const checkoutRoute = { name: 'checkout' }

watch(
  () => props.open,
  (open) => {
    if (open) {
      dialog.value?.showModal()
    } else {
      dialog.value?.close()
    }
  },
)

function onClose() {
  emit('close')
}

function onBackdropClick(event: MouseEvent) {
  if (event.target === dialog.value) {
    emit('close')
  }
}

function onRemove(key: string) {
  emit('remove', key)
}

function onUpdateQuantity(key: string, quantity: number) {
  emit('update-quantity', key, quantity)
}
</script>

<template>
  <dialog
    ref="dialog"
    class="drawer"
    aria-labelledby="cart-title"
    @close="onClose"
    @click="onBackdropClick"
  >
    <div class="drawer__panel">
      <header class="drawer__header">
        <h2 id="cart-title" class="drawer__title">Your cart</h2>
        <button type="button" class="drawer__close label" @click="onClose">Close</button>
      </header>

      <CartItemList
        v-if="hasItems"
        class="drawer__items"
        :items="items"
        @remove="onRemove"
        @update-quantity="onUpdateQuantity"
      />
      <p v-else class="drawer__empty">Your cart is empty. Configure a chair to add it here.</p>

      <footer v-if="hasItems" class="drawer__footer">
        <p class="drawer__subtotal">
          <span>Subtotal</span>
          <span>{{ subtotalLabel }}</span>
        </p>
        <p class="drawer__note">
          Shipping is calculated per chair. This is a demo shop: nothing will be ordered or charged.
        </p>
        <RouterLink :to="checkoutRoute" class="button button--solid" @click="onClose">
          Checkout
        </RouterLink>
      </footer>
    </div>
  </dialog>
</template>

<style scoped>
.drawer {
  width: min(var(--drawer-width), 100%);
  max-width: 100%;
  height: 100dvh;
  max-height: 100dvh;
  margin: 0 0 0 auto;
  padding: 0;
  border: 0;
  border-left: var(--border);
  background-color: var(--bg);
  color: var(--text);
}

.drawer[open] {
  animation: drawer-in var(--duration) var(--ease);
}

.drawer::backdrop {
  background-color: var(--backdrop);
}

.drawer__panel {
  display: grid;
  grid-template-rows: auto 1fr auto;
  height: 100%;
  padding: var(--space-5) var(--gutter);
}

.drawer__header {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  padding-bottom: var(--space-4);
  border-bottom: var(--border);
}

.drawer__title {
  font-size: var(--text-xl);
}

.drawer__close {
  min-height: var(--tap-size);
  padding: 0;
  border: 0;
  background: none;
  color: var(--muted);
  cursor: pointer;
}

.drawer__close:hover {
  color: var(--accent);
}

.drawer__items {
  overflow-y: auto;
}

.drawer__empty {
  padding-block: var(--space-6);
  color: var(--muted);
}

.drawer__footer {
  display: grid;
  gap: var(--space-3);
  padding-top: var(--space-4);
  border-top: var(--border);
}

.drawer__subtotal {
  display: flex;
  justify-content: space-between;
  font-size: var(--text-lg);
  font-weight: var(--weight-medium);
  font-variant-numeric: tabular-nums;
}

.drawer__note {
  font-size: var(--text-sm);
  color: var(--muted);
}

@keyframes drawer-in {
  from {
    transform: translateX(100%);
  }
  to {
    transform: none;
  }
}
</style>
