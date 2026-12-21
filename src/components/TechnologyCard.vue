<script setup lang="ts">
import { computed } from 'vue'
import ImageFrame from '@/components/ImageFrame.vue'
import { getChairRoute } from '@/composables/useChairs'
import { IMAGE_RATIO } from '@/config/images'
import type { Chair } from '@/types/chair'
import type { GalleryImage } from '@/types/ui'

const props = defineProps<{
  title: string
  text: string
  image: GalleryImage
  chairs: Chair[]
}>()

const links = computed(() =>
  props.chairs.map((chair) => ({
    id: chair.id,
    name: chair.name,
    route: getChairRoute(chair),
  })),
)

const hasLinks = computed(() => links.value.length > 0)
</script>

<template>
  <article class="technology">
    <ImageFrame :src="image.src" :alt="image.alt" :ratio="IMAGE_RATIO.card" />
    <h3 class="technology__title">{{ title }}</h3>
    <p class="technology__text">{{ text }}</p>
    <div v-if="hasLinks" class="technology__found">
      <p class="technology__label label">Found in</p>
      <ul class="technology__chairs">
        <li v-for="link in links" :key="link.id">
          <RouterLink :to="link.route" class="technology__chair">{{ link.name }}</RouterLink>
        </li>
      </ul>
    </div>
  </article>
</template>

<style scoped>
.technology {
  display: grid;
  align-content: start;
  gap: var(--space-3);
  padding-top: var(--space-4);
  border-top: var(--border);
  counter-increment: technology;
}

.technology__title {
  font-size: var(--text-lg);
}

.technology__title::before {
  content: counter(technology, decimal-leading-zero);
  display: block;
  margin-bottom: var(--space-2);
  font-size: var(--text-sm);
  color: var(--accent);
  font-variant-numeric: tabular-nums;
}

.technology__text {
  color: var(--muted);
}

.technology__found {
  display: grid;
  gap: var(--space-2);
}

.technology__label {
  color: var(--muted);
}

.technology__chairs {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
}

.technology__chair {
  display: inline-flex;
  align-items: center;
  min-height: var(--tap-size);
  padding-inline: var(--space-3);
  border: var(--border);
  border-radius: var(--radius-pill);
  font-size: var(--text-sm);
  text-decoration: none;
  transition:
    border-color var(--duration-fast) var(--ease),
    color var(--duration-fast) var(--ease);
}

.technology__chair:hover {
  border-color: var(--accent);
  color: var(--accent);
}
</style>
