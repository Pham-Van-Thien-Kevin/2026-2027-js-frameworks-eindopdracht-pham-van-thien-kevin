<script setup lang="ts">
import AppFooter from '@/components/AppFooter.vue'
import AppHeader from '@/components/AppHeader.vue'
import CartDrawer from '@/components/CartDrawer.vue'
import { useCart } from '@/composables/useCart'

const { items, isOpen, subtotal, updateQuantity, removeItem, closeCart } = useCart()
</script>

<template>
  <a class="skip-link label tap-target" href="#main">Skip to content</a>
  <AppHeader />
  <main id="main" class="site-main" tabindex="-1">
    <RouterView />
  </main>
  <AppFooter />
  <CartDrawer
    :open="isOpen"
    :items="items"
    :subtotal="subtotal"
    @close="closeCart"
    @remove="removeItem"
    @update-quantity="updateQuantity"
  />
</template>

<style scoped>
.skip-link {
  position: absolute;
  top: var(--space-3);
  left: var(--gutter);
  z-index: var(--z-skip-link);
  padding: var(--space-2) var(--space-3);
  background-color: var(--accent);
  color: var(--bg);
  text-decoration: none;
  transform: translateY(-200%);
  transition: transform var(--duration-fast) var(--ease);
}

.skip-link:focus {
  transform: none;
}

.site-main {
  flex: 1;
}

.site-main:focus {
  outline: none;
}
</style>
