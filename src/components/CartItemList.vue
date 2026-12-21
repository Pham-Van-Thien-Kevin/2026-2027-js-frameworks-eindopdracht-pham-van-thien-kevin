<script setup lang="ts">
import CartItemRow from '@/components/CartItemRow.vue'
import type { CartItem } from '@/types/cart'

defineProps<{
  items: CartItem[]
}>()

const emit = defineEmits<{
  remove: [key: string]
  'update-quantity': [key: string, quantity: number]
}>()

function onRemove(key: string) {
  emit('remove', key)
}

function onUpdateQuantity(key: string, quantity: number) {
  emit('update-quantity', key, quantity)
}
</script>

<template>
  <ul class="cart-list">
    <li v-for="item in items" :key="item.key">
      <CartItemRow :item="item" @remove="onRemove" @update-quantity="onUpdateQuantity" />
    </li>
  </ul>
</template>
