<script setup lang="ts">
import ImageFrame from '@/components/ImageFrame.vue'
import { IMAGE_RATIO } from '@/config/images'
import type { GalleryImage } from '@/types/ui'

defineProps<{
  title: string
  text: string
  image: GalleryImage
}>()
</script>

<template>
  <article class="value">
    <ImageFrame :src="image.src" :alt="image.alt" :ratio="IMAGE_RATIO.podium" />
    <h3 class="value__title">{{ title }}</h3>
    <p class="value__text">{{ text }}</p>
  </article>
</template>

<style scoped>
.value {
  display: grid;
  align-content: start;
  gap: var(--space-3);
}

.value__title {
  margin-top: var(--space-2);
  font-size: var(--text-lg);
}

.value__text {
  color: var(--muted-on-ink);
}
</style>
