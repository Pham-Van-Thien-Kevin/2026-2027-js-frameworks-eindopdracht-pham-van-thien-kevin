<script setup lang="ts">
import { getChairSlug } from '@/composables/useChairs'
import { FEATURED_CHAIR_ID, SITE_NAME } from '@/config/site'

const navLinks = [
  { label: 'Collection', to: { name: 'home' } },
  {
    label: 'Apex Racer R7',
    to: { name: 'chair-detail', params: { id: getChairSlug(FEATURED_CHAIR_ID) } },
  },
]
</script>

<template>
  <header class="site-header">
    <div class="container site-header__inner">
      <RouterLink :to="{ name: 'home' }" class="site-header__logo">{{ SITE_NAME }}</RouterLink>
      <nav aria-label="Main">
        <ul class="site-header__links">
          <li v-for="link in navLinks" :key="link.label">
            <RouterLink :to="link.to" class="site-header__link label">{{ link.label }}</RouterLink>
          </li>
        </ul>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.site-header {
  border-bottom: var(--border);
}

.site-header__inner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2) var(--space-4);
  padding-block: var(--space-4);
}

.site-header__logo {
  font-family: var(--font-display);
  font-weight: var(--weight-medium);
  font-size: var(--text-lg);
  letter-spacing: var(--tracking-label);
  text-transform: uppercase;
  text-decoration: none;
}

.site-header__links {
  display: flex;
  gap: var(--space-4);
}

.site-header__link {
  color: var(--muted);
  text-decoration: none;
  transition: color var(--duration) var(--ease);
}

.site-header__link:hover {
  color: var(--text);
}

.site-header__link[aria-current='page'] {
  color: var(--accent);
  text-decoration: underline;
}
</style>
