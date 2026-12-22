<script setup lang="ts"></script>

<template>
  <section>
    <h1>Page not found</h1>
    <p>The page you are looking for does not exist or has moved.</p>
    <RouterLink :to="{ name: 'home' }" class="tap-target">Back to the collection</RouterLink>
  </section>
</template>
