<script setup lang="ts"></script>

<template>
  <section class="not-found container">
    <h1 class="not-found__heading">Page not found</h1>
    <p class="not-found__text">The page you are looking for does not exist or has moved.</p>
    <RouterLink :to="{ name: 'home' }" class="button">Back to the collection</RouterLink>
  </section>
</template>

<style scoped>
.not-found {
  display: grid;
  justify-items: start;
  gap: var(--space-4);
  padding-block: var(--space-7) 0;
}

.not-found__heading {
  font-size: var(--text-2xl);
}

.not-found__text {
  max-width: var(--measure);
  color: var(--muted);
}
</style>
