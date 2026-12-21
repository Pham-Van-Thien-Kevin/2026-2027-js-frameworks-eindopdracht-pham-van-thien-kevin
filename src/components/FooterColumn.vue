<script setup lang="ts">
import { useId } from 'vue'
import type { NavLink } from '@/types/ui'

defineProps<{
  title: string
  links: NavLink[]
}>()

const headingId = useId()
</script>

<template>
  <nav class="footer-column" :aria-labelledby="headingId">
    <h2 :id="headingId" class="footer-column__title label">{{ title }}</h2>
    <ul class="footer-column__list">
      <li v-for="link in links" :key="link.label">
        <RouterLink :to="link.to" class="footer-column__link">{{ link.label }}</RouterLink>
      </li>
    </ul>
  </nav>
</template>

<style scoped>
.footer-column {
  display: grid;
  align-content: start;
  gap: var(--space-3);
}

.footer-column__title {
  color: var(--muted-on-ink);
}

.footer-column__list {
  display: grid;
}

.footer-column__link {
  display: inline-flex;
  align-items: center;
  min-height: var(--tap-size);
  text-decoration: none;
  transition: color var(--duration-fast) var(--ease);
}

.footer-column__link:hover {
  color: var(--accent-on-ink);
}
</style>
