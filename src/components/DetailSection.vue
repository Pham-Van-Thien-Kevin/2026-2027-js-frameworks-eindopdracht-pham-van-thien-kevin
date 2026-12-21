<script setup lang="ts">
import { useId } from 'vue'

defineProps<{
  title: string
}>()

const headingId = useId()
</script>

<template>
  <section :aria-labelledby="headingId">
    <h2 :id="headingId" class="detail-section__heading">{{ title }}</h2>
    <slot />
  </section>
</template>

<style scoped>
.detail-section__heading {
  margin-bottom: var(--space-5);
}
</style>
