<script setup lang="ts">
import AppFooter from '@/components/AppFooter.vue'
import AppHeader from '@/components/AppHeader.vue'
</script>

<template>
  <a class="skip-link label" href="#main">Skip to content</a>
  <AppHeader />
  <main id="main" class="site-main" tabindex="-1">
    <RouterView />
  </main>
  <AppFooter />
</template>

<style scoped>
.skip-link {
  position: absolute;
  top: var(--space-3);
  left: var(--gutter);
  z-index: 10;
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
