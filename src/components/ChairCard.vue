<script setup lang="ts">
import { computed, useTemplateRef } from 'vue'
import ImageFrame from '@/components/ImageFrame.vue'
import RatingStars from '@/components/RatingStars.vue'
import StockBadge from '@/components/StockBadge.vue'
import {
  getChairHeroAlt,
  getChairHeroUrl,
  getChairSlug,
  getChairStock,
} from '@/composables/useChairs'
import { useReveal } from '@/composables/useReveal'
import { CARD_IMAGE_POSITION, IMAGE_RATIO } from '@/config/images'
import type { Chair } from '@/types/chair'
import { formatPrice } from '@/utils/format'

const props = withDefaults(
  defineProps<{
    chair: Chair
    wide?: boolean
  }>(),
  { wide: false },
)

const card = useTemplateRef<HTMLElement>('card')
const { isRevealed } = useReveal(card)

const detailRoute = computed(() => ({
  name: 'chair-detail',
  params: { id: getChairSlug(props.chair.id) },
}))
const imageUrl = computed(() => getChairHeroUrl(props.chair))
const imageAlt = computed(() => getChairHeroAlt(props.chair))
const ratio = computed(() => (props.wide ? IMAGE_RATIO.wide : IMAGE_RATIO.card))
const stock = computed(() => getChairStock(props.chair))
const priceLabel = computed(() => `From ${formatPrice(props.chair.basePrice, props.chair.currency)}`)
const linkLabel = computed(() => `View ${props.chair.name}`)
</script>

<template>
  <article ref="card" class="card reveal" :class="{ 'is-revealed': isRevealed }">
    <RouterLink :to="detailRoute" class="card__link" :aria-label="linkLabel">
      <ImageFrame
        class="card__image"
        :src="imageUrl"
        :alt="imageAlt"
        :ratio="ratio"
        :position="CARD_IMAGE_POSITION"
      />
      <div class="card__body">
        <p class="card__brand label">{{ chair.brand }}</p>
        <h3 class="card__name">{{ chair.name }}</h3>
        <p class="card__price">{{ priceLabel }}</p>
        <div class="card__meta">
          <RatingStars :rating="chair.rating" :count="chair.reviewCount" />
          <StockBadge :stock="stock" />
        </div>
      </div>
    </RouterLink>
  </article>
</template>

<style scoped>
.card__link {
  display: grid;
  gap: var(--space-4);
  text-decoration: none;
}

.card__image :deep(img) {
  transition: transform var(--duration-slow) var(--ease);
}

.card__link:hover .card__image :deep(img) {
  transform: scale(var(--hover-zoom));
}

.card__body {
  display: grid;
  gap: var(--space-2);
  padding-bottom: var(--space-4);
  border-bottom: var(--border);
  transition: border-color var(--duration) var(--ease);
}

.card__link:hover .card__body {
  border-color: var(--accent);
}

.card__brand {
  color: var(--muted);
}

.card__name {
  font-size: var(--text-xl);
}

.card__meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2) var(--space-4);
}
</style>
