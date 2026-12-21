<script setup lang="ts">
import { ref, useId, watch } from 'vue'
import { useRoute } from 'vue-router'
import CartButton from '@/components/CartButton.vue'
import FlagshipMenu from '@/components/FlagshipMenu.vue'
import HamburgerButton from '@/components/HamburgerButton.vue'
import { useCart } from '@/composables/useCart'
import { useChairs } from '@/composables/useChairs'
import { COLLECTION_HASH, SITE_NAME } from '@/config/site'

const route = useRoute()
const { count, openCart } = useCart()
const { getFlagshipChairs } = useChairs()

const flagships = getFlagshipChairs()
const collectionRoute = { name: 'home', hash: COLLECTION_HASH }
const menuId = useId()
const isMenuOpen = ref(false)
let menuTrigger: HTMLElement | null = null

watch(() => route.fullPath, closeMenu)

function toggleMenu() {
  if (!isMenuOpen.value && document.activeElement instanceof HTMLElement) {
    menuTrigger = document.activeElement
  }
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
  menuTrigger?.focus()
}
</script>

<template>
  <header class="site-header" @keydown.esc="closeMenuWithKeyboard">
    <div class="site-header__inner container">
      <HamburgerButton
        class="site-header__burger"
        :open="isMenuOpen"
        :controls="menuId"
        @toggle="toggleMenu"
      />
      <nav class="site-header__nav" aria-label="Main">
        <ul class="site-header__links">
          <li>
            <button
              type="button"
              class="site-header__link site-header__toggle label"
              :aria-expanded="isMenuOpen"
              :aria-controls="menuId"
              @click="toggleMenu"
            >
              Flagships
            </button>
          </li>
          <li>
            <RouterLink :to="collectionRoute" class="site-header__link label">
              Collection
            </RouterLink>
          </li>
        </ul>
      </nav>
      <FlagshipMenu
        v-show="isMenuOpen"
        :id="menuId"
        class="site-header__menu"
        :chairs="flagships"
        @navigate="closeMenu"
      >
        <nav class="site-header__mobile-nav" aria-label="Main">
          <RouterLink :to="collectionRoute" class="site-header__mobile-link" @click="closeMenu">
            Collection
          </RouterLink>
        </nav>
      </FlagshipMenu>
      <RouterLink :to="{ name: 'home' }" class="site-header__logo">{{ SITE_NAME }}</RouterLink>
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
  grid-template-areas: 'start logo cart';
  align-items: center;
  gap: var(--space-3);
  padding-block: var(--space-2);
}

.site-header__burger,
.site-header__nav {
  grid-area: start;
  justify-self: start;
}

.site-header__nav {
  display: none;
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

.site-header__links {
  display: flex;
  gap: var(--space-4);
}

.site-header__link {
  display: inline-flex;
  align-items: center;
  min-height: var(--tap-size);
  color: var(--muted);
  text-decoration: none;
  text-underline-offset: 0.5em;
  transition: color var(--duration-fast) var(--ease);
}

.site-header__link:hover,
.site-header__toggle[aria-expanded='true'] {
  color: var(--text);
}

.site-header__toggle {
  padding: 0;
  border: 0;
  background: none;
  cursor: pointer;
}

.site-header__toggle[aria-expanded='true'] {
  text-decoration: underline;
}

.site-header__mobile-nav {
  padding-bottom: var(--space-4);
  border-bottom: var(--border);
}

.site-header__mobile-link {
  font-size: var(--text-xl);
  font-weight: var(--weight-light);
  text-decoration: none;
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

@media (min-width: 48rem) {
  .site-header__burger,
  .site-header__mobile-nav {
    display: none;
  }

  .site-header__nav {
    display: block;
  }
}
</style>
