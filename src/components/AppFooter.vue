<script setup lang="ts">
import FooterColumn from '@/components/FooterColumn.vue'
import { getChairRoute, useChairs } from '@/composables/useChairs'
import { NAV_LINKS } from '@/config/navigation'
import { SITE_NAME } from '@/config/site'
import type { NavLink } from '@/types/ui'

const { getFlagshipChairs } = useChairs()

const flagshipLinks: NavLink[] = getFlagshipChairs().map((chair) => ({
  label: chair.name,
  to: getChairRoute(chair),
}))

const currentYear = new Date().getFullYear()
</script>

<template>
  <footer class="site-footer">
    <div class="container site-footer__inner">
      <div class="site-footer__intro">
        <RouterLink :to="{ name: 'home' }" class="site-footer__brand tap-target">{{ SITE_NAME }}</RouterLink>
        <p class="site-footer__statement">Gaming chairs, made quietly well.</p>
      </div>
      <FooterColumn title="Explore" :links="NAV_LINKS" />
      <FooterColumn title="Flagships" :links="flagshipLinks" />
      <p class="site-footer__meta label">
        &copy; {{ currentYear }} {{ SITE_NAME }}. A student project, not a real shop.
      </p>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  margin-top: var(--space-8);
  background-color: var(--ink);
  color: var(--on-ink);
}

.site-footer__inner {
  display: grid;
  gap: var(--space-6);
  padding-block: var(--space-7) var(--space-5);
}

.site-footer__intro {
  display: grid;
  align-content: start;
  gap: var(--space-3);
}

.site-footer__brand {
  justify-self: start;
  font-family: var(--font-display);
  font-weight: var(--weight-medium);
  font-size: var(--text-lg);
  letter-spacing: var(--tracking-label);
  text-transform: uppercase;
  text-decoration: none;
}

.site-footer__statement {
  max-width: var(--measure);
  color: var(--muted-on-ink);
}

.site-footer__meta {
  padding-top: var(--space-4);
  border-top: var(--border-on-ink);
  color: var(--muted-on-ink);
}

@media (min-width: 48rem) {
  .site-footer__inner {
    grid-template-columns: 2fr 1fr 1fr;
  }

  .site-footer__meta {
    grid-column: 1 / -1;
  }
}
</style>
