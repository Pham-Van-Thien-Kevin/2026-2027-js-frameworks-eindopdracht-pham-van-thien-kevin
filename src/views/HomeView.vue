<script setup lang="ts">
import { computed, useTemplateRef } from 'vue'
import ChairGrid from '@/components/ChairGrid.vue'
import EmptyResults from '@/components/EmptyResults.vue'
import FilterBar from '@/components/FilterBar.vue'
import HeroSection from '@/components/HeroSection.vue'
import { useChairFilters } from '@/composables/useChairFilters'
import { useChairs } from '@/composables/useChairs'
import { useReveal } from '@/composables/useReveal'
import { FEATURED_CHAIR_ID } from '@/config/site'

const { getChairs, getChairById, getAllTags, getPriceBounds } = useChairs()

const chairs = getChairs()
const featuredChair = getChairById(FEATURED_CHAIR_ID)
const tags = getAllTags()
const priceBounds = getPriceBounds()

const { filters, filteredChairs, resetFilters } = useChairFilters(chairs)

const statement = useTemplateRef<HTMLElement>('statement')
const { isRevealed: isStatementRevealed } = useReveal(statement)

const resultLabel = computed(() => {
  const count = filteredChairs.value.length
  return `${count} ${count === 1 ? 'chair' : 'chairs'}`
})
</script>

<template>
  <HeroSection v-if="featuredChair" :chair="featuredChair" heading="Gaming chairs in quiet luxury" />

  <section
    ref="statement"
    class="statement container reveal"
    :class="{ 'is-revealed': isStatementRevealed }"
    aria-labelledby="statement-heading"
  >
    <p class="statement__eyebrow label">The house</p>
    <h2 id="statement-heading" class="statement__title">Seating, considered.</h2>
    <p class="statement__text">
      A small collection of chairs, chosen for how they hold you through a long evening. Honest
      materials, quiet engineering and nothing you will not use.
    </p>
  </section>

  <section class="collection container" aria-labelledby="collection-heading">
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
.statement {
  display: grid;
  justify-items: center;
  gap: var(--space-4);
  padding-block: var(--space-8);
  text-align: center;
}

.statement__eyebrow {
  color: var(--accent);
}

.statement__title {
  font-size: var(--text-2xl);
}

.statement__text {
  max-width: var(--measure);
  color: var(--muted);
  font-size: var(--text-lg);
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
