<script setup lang="ts">
import { ref, useId, useTemplateRef, watch } from 'vue'
import { useRoute } from 'vue-router'
import CartButton from '@/components/CartButton.vue'
import HamburgerButton from '@/components/HamburgerButton.vue'
import SiteMenu from '@/components/SiteMenu.vue'
import { useCart } from '@/composables/useCart'
import { useChairs } from '@/composables/useChairs'
import { NAV_LINKS } from '@/config/navigation'
import { SITE_NAME } from '@/config/site'

const route = useRoute()
const { count, openCart } = useCart()
const { getFlagshipChairs } = useChairs()

const flagships = getFlagshipChairs()
const menuId = useId()
const isMenuOpen = ref(false)
const menuButton = useTemplateRef<InstanceType<typeof HamburgerButton>>('menuButton')

watch(() => route.fullPath, closeMenu)

function toggleMenu() {
  isMenuOpen.value = !isMenuOpen.value
}

function closeMenu() {
  isMenuOpen.value = false
}

function closeMenuWithKeyboard() {
  if (!isMenuOpen.value) {
    return
  }
  closeMenu()
  menuButton.value?.focus()
}
</script>

<template>
  <header class="site-header" @keydown.esc="closeMenuWithKeyboard">
    <div class="site-header__inner container">
      <HamburgerButton
        ref="menuButton"
        class="site-header__burger"
        :open="isMenuOpen"
        :controls="menuId"
        @toggle="toggleMenu"
      />
      <SiteMenu
        v-show="isMenuOpen"
        :id="menuId"
        class="site-header__menu"
        :links="NAV_LINKS"
        :chairs="flagships"
        @navigate="closeMenu"
      />
      <RouterLink :to="{ name: 'home' }" class="site-header__logo tap-target">{{ SITE_NAME }}</RouterLink>
      <CartButton class="site-header__cart" :count="count" @open="openCart" />
    </div>
    <div v-if="isMenuOpen" class="site-header__backdrop" @click="closeMenu"></div>
  </header>
</template>

<style scoped>
.site-header {
  position: relative;
  z-index: var(--z-header);
  border-bottom: var(--border);
  background-color: var(--bg);
}

.site-header__inner {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  grid-template-areas: 'menu logo cart';
  align-items: center;
  gap: var(--space-3);
  padding-block: var(--space-2);
}

.site-header__burger {
  grid-area: menu;
  justify-self: start;
}

.site-header__logo {
  grid-area: logo;
  font-family: var(--font-display);
  font-weight: var(--weight-medium);
  font-size: var(--text-lg);
  letter-spacing: var(--tracking-label);
  text-transform: uppercase;
  text-decoration: none;
}

.site-header__cart {
  grid-area: cart;
  justify-self: end;
}

.site-header__menu {
  position: absolute;
  top: 100%;
  right: 0;
  left: 0;
  z-index: 1;
}

.site-header__backdrop {
  position: absolute;
  top: 100%;
  right: 0;
  left: 0;
  height: 100dvh;
  background-color: var(--backdrop);
}
</style>
