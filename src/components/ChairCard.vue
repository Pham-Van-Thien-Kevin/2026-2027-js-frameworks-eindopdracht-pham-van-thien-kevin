<script setup lang="ts">
import { computed, useTemplateRef } from 'vue'
import ColorDots from '@/components/ColorDots.vue'
import ImageFrame from '@/components/ImageFrame.vue'
import RatingStars from '@/components/RatingStars.vue'
import StockBadge from '@/components/StockBadge.vue'
import {
  getChairHeroAlt,
  getChairHeroUrl,
  getChairImageUrl,
  getChairRoute,
  getChairStock,
} from '@/composables/useChairs'
import { useReveal } from '@/composables/useReveal'
import { CARD_IMAGE_POSITION, GALLERY_VIEWS, IMAGE_RATIO } from '@/config/images'
import type { Chair } from '@/types/chair'
import { formatList, formatPrice } from '@/utils/format'

const props = withDefaults(
  defineProps<{
    chair: Chair
    wide?: boolean
  }>(),
  { wide: false },
)

const card = useTemplateRef<HTMLElement>('card')
const { isRevealed } = useReveal(card)

const detailRoute = computed(() => getChairRoute(props.chair))
const imageUrl = computed(() => getChairHeroUrl(props.chair))
const imageAlt = computed(() => getChairHeroAlt(props.chair))
const hoverImageUrl = computed(() => getChairImageUrl(props.chair.id, GALLERY_VIEWS.side.file))
const ratio = computed(() => (props.wide ? IMAGE_RATIO.wide : IMAGE_RATIO.card))
const stock = computed(() => getChairStock(props.chair))
const priceLabel = computed(
  () => `From ${formatPrice(props.chair.basePrice, props.chair.currency)}`,
)
const colorNames = computed(() => formatList(props.chair.colorSchemes.map((scheme) => scheme.name)))
const linkLabel = computed(() => `View ${props.chair.name}, available in ${colorNames.value}`)
</script>

<template>
  <article ref="card" class="card reveal" :class="{ 'is-revealed': isRevealed }">
    <RouterLink :to="detailRoute" class="card__link" :aria-label="linkLabel">
      <div class="card__media">
        <ImageFrame
          class="card__image"
          :src="imageUrl"
          :alt="imageAlt"
          :ratio="ratio"
          :position="CARD_IMAGE_POSITION"
        />
        <ImageFrame
          v-if="hoverImageUrl"
          class="card__image card__image--hover"
          :src="hoverImageUrl"
          alt=""
          :ratio="ratio"
          :position="CARD_IMAGE_POSITION"
          aria-hidden="true"
        />
      </div>
      <div class="card__body">
        <p class="card__brand label">{{ chair.brand }}</p>
        <h3 class="card__name">{{ chair.name }}</h3>
        <p class="card__price">{{ priceLabel }}</p>
        <ColorDots :schemes="chair.colorSchemes" />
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

.card__media {
  position: relative;
}

.card__image--hover {
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity var(--duration) var(--ease);
}

.card__link:hover .card__image--hover,
.card__link:focus-visible .card__image--hover {
  opacity: 1;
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
