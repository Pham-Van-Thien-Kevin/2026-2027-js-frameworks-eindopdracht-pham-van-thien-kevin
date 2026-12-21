<script setup lang="ts">
import { computed } from 'vue'
import ChairGrid from '@/components/ChairGrid.vue'
import EmptyResults from '@/components/EmptyResults.vue'
import FilterBar from '@/components/FilterBar.vue'
import FlagshipShowcase from '@/components/FlagshipShowcase.vue'
import HeroSection from '@/components/HeroSection.vue'
import { useChairFilters } from '@/composables/useChairFilters'
import { useChairs } from '@/composables/useChairs'
import { FEATURED_CHAIR_ID } from '@/config/site'

const { getChairs, getChairById, getFlagshipChairs, getAllTags, getPriceBounds } = useChairs()

const chairs = getChairs()
const featuredChair = getChairById(FEATURED_CHAIR_ID)
const flagships = getFlagshipChairs()
const tags = getAllTags()
const priceBounds = getPriceBounds()

const { filters, filteredChairs, resetFilters } = useChairFilters(chairs)

const resultLabel = computed(() => {
  const count = filteredChairs.value.length
  return `${count} ${count === 1 ? 'chair' : 'chairs'}`
})
</script>

<template>
  <HeroSection
    v-if="featuredChair"
    :chair="featuredChair"
    heading="Gaming chairs in quiet luxury"
    intro="Chosen for how they hold you through a long evening. Honest materials, quiet engineering and nothing you will not use."
  />

  <FlagshipShowcase :chairs="flagships" />

  <section id="collection" class="collection container" aria-labelledby="collection-heading">
    <div class="collection__header">
      <h2 id="collection-heading">The collection</h2>
      <p class="collection__count label" aria-live="polite">{{ resultLabel }}</p>
    </div>

    <FilterBar v-model:filters="filters" :tags="tags" :price-bounds="priceBounds" />

    <ChairGrid v-if="filteredChairs.length" :chairs="filteredChairs" />
    <EmptyResults v-else @reset="resetFilters" />
  </section>
</template>

<style scoped>
.collection {
  padding-top: var(--space-7);
  border-top: var(--border);
}

.collection__header {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: var(--space-3);
  margin-bottom: var(--space-5);
}

.collection__count {
  color: var(--muted);
}
</style>
