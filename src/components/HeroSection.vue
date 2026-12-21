<script setup lang="ts">
import { computed } from 'vue'
import { getChairHeroAlt, getChairHeroUrl, getChairSlug } from '@/composables/useChairs'
import { HERO_IMAGE_SIZE } from '@/config/images'
import type { Chair } from '@/types/chair'

const props = defineProps<{
  chair: Chair
  heading: string
}>()

const imageUrl = computed(() => getChairHeroUrl(props.chair))
const imageAlt = computed(() => getChairHeroAlt(props.chair))
const detailRoute = computed(() => ({
  name: 'chair-detail',
  params: { id: getChairSlug(props.chair.id) },
}))
</script>

<template>
  <section class="hero" aria-labelledby="hero-heading">
    <img
      v-if="imageUrl"
      class="hero__image"
      :src="imageUrl"
      :alt="imageAlt"
      :width="HERO_IMAGE_SIZE.width"
      :height="HERO_IMAGE_SIZE.height"
      fetchpriority="high"
    />
    <div class="hero__content">
      <h1 id="hero-heading" class="hero__heading label">{{ heading }}</h1>
      <p class="hero__brand label">{{ chair.brand }}</p>
      <p class="hero__title">{{ chair.name }}</p>
      <p class="hero__tagline">{{ chair.tagline }}</p>
      <RouterLink :to="detailRoute" class="hero__link label">
        Discover<span class="visually-hidden"> the {{ chair.name }}</span>
      </RouterLink>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  display: grid;
  min-height: var(--hero-min-height);
  overflow: hidden;
  isolation: isolate;
  background-color: var(--ink);
  color: var(--on-ink);
}

.hero__image {
  position: absolute;
  inset: 0;
  z-index: -2;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 30% center;
  transform-origin: left center;
  animation: hero-zoom var(--duration-hero) ease-in-out forwards;
}

.hero::after {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  background: linear-gradient(
    to top,
    color-mix(in srgb, var(--ink) 95%, transparent) 15%,
    transparent 70%
  );
}

.hero__content {
  align-self: end;
  display: grid;
  justify-items: start;
  gap: var(--space-3);
  max-width: var(--measure);
  padding: var(--space-6) var(--gutter);
  animation: hero-fade var(--duration-slow) var(--ease) var(--duration) both;
}

.hero__heading {
  color: var(--accent-on-ink);
}

.hero__brand {
  margin-top: var(--space-3);
  color: var(--muted-on-ink);
}

.hero__title {
  font-family: var(--font-display);
  font-size: var(--text-3xl);
  font-weight: var(--weight-light);
  line-height: var(--leading-tight);
  letter-spacing: var(--tracking-tight);
  text-wrap: balance;
}

.hero__tagline {
  font-size: var(--text-lg);
  color: var(--on-ink);
}

.hero__link {
  margin-top: var(--space-3);
  padding-bottom: var(--space-1);
  border-bottom: 1px solid var(--accent-on-ink);
  color: var(--accent-on-ink);
  text-decoration: none;
  transition: color var(--duration) var(--ease);
}

.hero__link:hover {
  color: var(--on-ink);
}

@media (min-width: 64rem) {
  .hero {
    min-height: 0;
    max-height: 100svh;
    aspect-ratio: 16 / 9;
  }

  .hero__image {
    object-position: center;
  }

  .hero::after {
    background:
      linear-gradient(to left, color-mix(in srgb, var(--ink) 85%, transparent) 20%, transparent 60%),
      linear-gradient(to top, color-mix(in srgb, var(--ink) 80%, transparent), transparent 35%);
  }

  .hero__content {
    align-self: center;
    justify-self: end;
    margin-right: max(var(--gutter), calc((100vw - var(--container-max)) / 2));
    padding: 0;
  }
}

@keyframes hero-zoom {
  from {
    transform: scale(1);
  }
  to {
    transform: scale(var(--hero-zoom));
  }
}

@keyframes hero-fade {
  from {
    opacity: 0;
    transform: translateY(var(--space-3));
  }
  to {
    opacity: 1;
    transform: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .hero__image,
  .hero__content {
    animation: none;
  }
}
</style>
