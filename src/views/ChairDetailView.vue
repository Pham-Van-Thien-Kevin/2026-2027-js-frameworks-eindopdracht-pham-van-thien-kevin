<script setup lang="ts">
import { computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import AddToCart from '@/components/AddToCart.vue'
import AssemblySteps from '@/components/AssemblySteps.vue'
import ChairCard from '@/components/ChairCard.vue'
import ColorSwatchPicker from '@/components/ColorSwatchPicker.vue'
import ExtrasPicker from '@/components/ExtrasPicker.vue'
import InfoAccordion from '@/components/InfoAccordion.vue'
import OptionSelector from '@/components/OptionSelector.vue'
import PriceSummary from '@/components/PriceSummary.vue'
import ProductGallery from '@/components/ProductGallery.vue'
import RatingStars from '@/components/RatingStars.vue'
import SpecsTable from '@/components/SpecsTable.vue'
import { getGalleryImages, useChairs } from '@/composables/useChairs'
import { useCart } from '@/composables/useCart'
import { useConfigurator } from '@/composables/useConfigurator'
import { getChairInfoItems } from '@/utils/chair-info'
import { formatPrice } from '@/utils/format'

const RELATED_COUNT = 3

const route = useRoute()
const router = useRouter()
const { getChairById, getRelatedChairs } = useChairs()
const { addItem, openCart } = useCart()

const chairId = computed(() => String(route.params.id))
const chair = computed(() => getChairById(chairId.value))

const {
  selectedColor,
  selectedUpholstery,
  selectedSize,
  selectedExtras,
  colorScheme,
  upholsteryOptions,
  sizeOptions,
  breakdown,
  summary,
  toggleExtra,
} = useConfigurator(chair)

const galleryImages = computed(() =>
  chair.value ? getGalleryImages(chair.value, selectedColor.value) : [],
)
const glowColor = computed(() => colorScheme.value?.accent)
const totalLabel = computed(() =>
  breakdown.value ? formatPrice(breakdown.value.total, breakdown.value.currency) : '',
)
const infoItems = computed(() => (chair.value ? getChairInfoItems(chair.value) : []))
const relatedChairs = computed(() =>
  chair.value ? getRelatedChairs(chair.value, RELATED_COUNT) : [],
)

function addToCart() {
  if (!chair.value || !breakdown.value) {
    return
  }

  addItem({
    chairId: chair.value.id,
    name: chair.value.name,
    brand: chair.value.brand,
    configuration: summary.value,
    unitPrice: breakdown.value.total,
    currency: breakdown.value.currency,
    imageSrc: galleryImages.value[0]?.src ?? null,
  })
  openCart()
}

watch(
  chairId,
  () => {
    if (!chair.value) {
      router.replace({
        name: 'not-found',
        params: { pathMatch: route.path.substring(1).split('/') },
        query: route.query,
        hash: route.hash,
      })
    }
  },
  { immediate: true },
)
</script>

<template>
  <article v-if="chair && breakdown" class="detail">
    <div class="detail__top container">
      <div class="detail__media">
        <ProductGallery :images="galleryImages" :glow="glowColor" />
      </div>

      <div id="configure" class="detail__config">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <ol class="breadcrumb__list">
            <li><RouterLink :to="{ name: 'home' }">Collection</RouterLink></li>
            <li aria-current="page">{{ chair.name }}</li>
          </ol>
        </nav>

        <header class="detail__header">
          <p class="detail__brand label">{{ chair.brand }}</p>
          <h1 class="detail__title">{{ chair.name }}</h1>
          <p class="detail__tagline">{{ chair.tagline }}</p>
          <RatingStars :rating="chair.rating" :count="chair.reviewCount" />
          <p class="detail__price">{{ totalLabel }}</p>
        </header>

        <ColorSwatchPicker v-model="selectedColor" :schemes="chair.colorSchemes" />
        <OptionSelector
          v-model="selectedUpholstery"
          label="Upholstery"
          :options="upholsteryOptions"
          :currency="chair.currency"
        />
        <OptionSelector
          v-model="selectedSize"
          label="Size"
          :options="sizeOptions"
          :currency="chair.currency"
        />
        <ExtrasPicker
          :extras="chair.extras"
          :selected="selectedExtras"
          :currency="chair.currency"
          @toggle="toggleExtra"
        />
        <PriceSummary :breakdown="breakdown" />
        <AddToCart :key="chair.id" :available="chair.inStock" @add="addToCart" />
      </div>
    </div>

    <section class="detail__section container" aria-labelledby="about-heading">
      <h2 id="about-heading" class="detail__heading">About this chair</h2>
      <div class="detail__about">
        <p class="detail__description">{{ chair.description }}</p>
        <ul class="detail__highlights">
          <li v-for="highlight in chair.highlights" :key="highlight">{{ highlight }}</li>
        </ul>
      </div>
    </section>

    <div class="detail__section detail__columns container">
      <section aria-labelledby="specs-heading">
        <h2 id="specs-heading" class="detail__heading">Specifications</h2>
        <SpecsTable :specifications="chair.specifications" />
      </section>
      <section aria-labelledby="assembly-heading">
        <h2 id="assembly-heading" class="detail__heading">Assembly</h2>
        <AssemblySteps :assembly="chair.assembly" />
      </section>
    </div>

    <section class="detail__section container" aria-labelledby="care-heading">
      <h2 id="care-heading" class="detail__heading">Delivery and care</h2>
      <InfoAccordion :items="infoItems" />
    </section>

    <section class="detail__section container" aria-labelledby="related-heading">
      <h2 id="related-heading" class="detail__heading">More from the collection</h2>
      <ul class="detail__related">
        <li v-for="related in relatedChairs" :key="related.id">
          <ChairCard :chair="related" />
        </li>
      </ul>
    </section>
  </article>
</template>

<style scoped>
.detail__top {
  display: grid;
  gap: var(--space-6);
  padding-block: var(--space-5) var(--space-7);
}

.detail__config {
  display: grid;
  align-content: start;
  gap: var(--space-5);
}

.breadcrumb__list {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
  padding: 0;
  list-style: none;
  font-size: var(--text-sm);
  color: var(--muted);
}

.breadcrumb__list li + li::before {
  content: '/';
  margin-right: var(--space-2);
}

.breadcrumb__list a {
  text-decoration: none;
}

.breadcrumb__list a:hover {
  color: var(--accent);
}

.detail__header {
  display: grid;
  gap: var(--space-2);
}

.detail__brand {
  color: var(--muted);
}

.detail__tagline {
  font-size: var(--text-lg);
  color: var(--muted);
}

.detail__price {
  margin-top: var(--space-2);
  font-size: var(--text-xl);
  font-variant-numeric: tabular-nums;
}

.detail__section {
  padding-block: var(--space-7);
  border-top: var(--border);
}

.detail__heading {
  margin-bottom: var(--space-5);
}

.detail__about {
  display: grid;
  gap: var(--space-5);
}

.detail__description {
  max-width: var(--measure);
  font-size: var(--text-lg);
}

.detail__highlights {
  display: grid;
  gap: var(--space-3);
  padding: 0;
  list-style: none;
}

.detail__highlights li {
  padding-bottom: var(--space-3);
  border-bottom: var(--border);
}

.detail__columns {
  display: grid;
  gap: var(--space-7);
}

.detail__related {
  display: grid;
  gap: var(--space-6) var(--space-4);
  padding: 0;
  list-style: none;
}

@media (min-width: 40rem) {
  .detail__related {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 64rem) {
  .detail__top {
    grid-template-columns: 7fr 5fr;
    align-items: start;
    gap: var(--space-7);
  }

  .detail__media {
    position: sticky;
    top: var(--space-5);
  }

  .detail__about,
  .detail__columns {
    grid-template-columns: repeat(2, 1fr);
  }

  .detail__related {
    grid-template-columns: repeat(3, 1fr);
  }
}
</style>
