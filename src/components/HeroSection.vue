<script setup lang="ts">
import { computed } from 'vue'
import { getChairHeroAlt, getChairHeroUrl } from '@/composables/useChairs'
import { HERO_IMAGE_SIZE } from '@/config/images'
import { COLLECTION_HASH } from '@/config/site'
import type { Chair } from '@/types/chair'

const props = defineProps<{
  chair: Chair
  heading: string
  intro: string
}>()

const imageUrl = computed(() => getChairHeroUrl(props.chair))
const imageAlt = computed(() => getChairHeroAlt(props.chair))
const collectionRoute = { name: 'home', hash: COLLECTION_HASH }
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
      <h1 id="hero-heading" class="hero__heading">{{ heading }}</h1>
      <p class="hero__intro">{{ intro }}</p>
      <RouterLink :to="collectionRoute" class="button button--on-ink">
        Explore the collection
      </RouterLink>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  display: grid;
  min-height: var(--hero-min-height);
  overflow: clip;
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
    color-mix(in srgb, var(--ink) 95%, transparent) 20%,
    transparent 70%
  );
}

.hero__content {
  align-self: end;
  display: grid;
  justify-items: center;
  gap: var(--space-4);
  padding: var(--space-6) var(--gutter);
  text-align: center;
  animation: hero-fade var(--duration-slow) var(--ease) var(--duration) both;
}

.hero__heading {
  max-width: 12ch;
  font-size: var(--text-3xl);
  text-wrap: balance;
}

.hero__intro {
  max-width: var(--measure);
  font-size: var(--text-lg);
  color: var(--muted-on-ink);
}

@media (min-width: 64rem) {
  .hero {
    width: 100%;
    min-height: 0;
    max-height: 100svh;
    aspect-ratio: 16 / 9;
  }

  .hero__image {
    object-position: center;
  }

  .hero::after {
    background: linear-gradient(
      to left,
      color-mix(in srgb, var(--ink) 80%, transparent) 15%,
      transparent 55%
    );
  }

  .hero__content {
    align-self: center;
    justify-self: end;
    width: min(40%, var(--measure));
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

@keyframes hero-parallax {
  to {
    translate: 0 var(--hero-parallax-shift);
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

@supports (animation-timeline: view()) {
  .hero__image {
    animation:
      hero-zoom var(--duration-hero) ease-in-out forwards,
      hero-parallax linear both;
    animation-timeline: auto, view();
    animation-range: normal, exit;
  }
}

@media (prefers-reduced-motion: reduce) {
  .hero__image,
  .hero__content {
    animation: none;
  }
}
</style>
