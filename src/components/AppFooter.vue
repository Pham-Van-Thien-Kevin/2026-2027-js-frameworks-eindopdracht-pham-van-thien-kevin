<script setup lang="ts">
import { SITE_NAME } from '@/config/site'

const currentYear = new Date().getFullYear()
</script>

<template>
  <footer class="site-footer">
    <div class="container site-footer__inner">
      <p class="site-footer__brand">{{ SITE_NAME }}</p>
      <p class="site-footer__statement">Gaming chairs, made quietly well.</p>
      <p class="site-footer__meta label">
        &copy; {{ currentYear }} {{ SITE_NAME }}. A student project, not a real shop.
      </p>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  margin-top: var(--space-8);
  border-top: var(--border);
}

.site-footer__inner {
  display: grid;
  gap: var(--space-3);
  padding-block: var(--space-6);
}

.site-footer__brand {
  font-family: var(--font-display);
  font-weight: var(--weight-medium);
  font-size: var(--text-lg);
  letter-spacing: var(--tracking-label);
  text-transform: uppercase;
}

.site-footer__statement {
  color: var(--muted);
}

.site-footer__meta {
  color: var(--muted);
}

@media (min-width: 48rem) {
  .site-footer__inner {
    grid-template-columns: 1fr auto;
    align-items: end;
  }

  .site-footer__meta {
    grid-column: 1 / -1;
    padding-top: var(--space-4);
    border-top: var(--border);
  }
}
</style>
