<script setup lang="ts">
import { computed, ref, useId } from 'vue'
import ImageFrame from '@/components/ImageFrame.vue'
import { getChairHeroAlt, getChairHeroUrl, getChairRoute } from '@/composables/useChairs'
import { IMAGE_RATIO } from '@/config/images'
import { CONFIGURE_HASH } from '@/config/site'
import type { Chair } from '@/types/chair'
import { getChairStats } from '@/utils/chair-info'

const props = defineProps<{
  chairs: Chair[]
}>()

const baseId = useId()
const panelId = `${baseId}-panel`
const activeIndex = ref(0)

function getTabId(index: number): string {
  return `${baseId}-tab-${index}`
}

const tabs = computed(() =>
  props.chairs.map((chair, index) => ({
    key: chair.id,
    index,
    label: chair.name,
    id: getTabId(index),
    selected: index === activeIndex.value,
    tabindex: index === activeIndex.value ? 0 : -1,
  })),
)

const activeTabId = computed(() => getTabId(activeIndex.value))

const panel = computed(() => {
  const chair = props.chairs[activeIndex.value]
  if (!chair) {
    return null
  }
  return {
    key: chair.id,
    name: chair.name,
    tagline: chair.tagline,
    imageSrc: getChairHeroUrl(chair),
    imageAlt: getChairHeroAlt(chair),
    stats: getChairStats(chair),
    discoverRoute: getChairRoute(chair),
    configureRoute: getChairRoute(chair, CONFIGURE_HASH),
  }
})

function select(index: number) {
  activeIndex.value = index
}

function onKeydown(event: KeyboardEvent) {
  const lastIndex = props.chairs.length - 1
  const current = activeIndex.value
  const targets: Record<string, number> = {
    ArrowRight: current === lastIndex ? 0 : current + 1,
    ArrowLeft: current === 0 ? lastIndex : current - 1,
    Home: 0,
    End: lastIndex,
  }
  const target = targets[event.key]

  if (target === undefined) {
    return
  }
  event.preventDefault()
  select(target)
  document.getElementById(getTabId(target))?.focus()
}
</script>

<template>
  <section class="showcase" aria-labelledby="showcase-heading">
    <div class="showcase__header container">
      <p class="showcase__eyebrow label">Flagships</p>
      <h2 id="showcase-heading" class="showcase__heading">The pinnacle of the collection</h2>
    </div>

    <div class="showcase__tabs" role="tablist" aria-label="Flagship chairs" @keydown="onKeydown">
      <button
        v-for="tab in tabs"
        :id="tab.id"
        :key="tab.key"
        type="button"
        role="tab"
        class="showcase__tab"
        :aria-selected="tab.selected"
        :aria-controls="panelId"
        :tabindex="tab.tabindex"
        @click="select(tab.index)"
      >
        {{ tab.label }}
      </button>
    </div>

    <div
      v-if="panel"
      :id="panelId"
      class="showcase__panel container"
      role="tabpanel"
      :aria-labelledby="activeTabId"
    >
      <div :key="panel.key" class="showcase__intro">
        <h3 class="showcase__title">{{ panel.name }}.</h3>
        <p class="showcase__tagline">{{ panel.tagline }}</p>
      </div>

      <ImageFrame
        :key="panel.imageAlt"
        class="showcase__image"
        :src="panel.imageSrc"
        :alt="panel.imageAlt"
        :ratio="IMAGE_RATIO.wide"
      />

      <dl class="showcase__stats">
        <div v-for="stat in panel.stats" :key="stat.label" class="showcase__stat">
          <dt class="showcase__stat-label">{{ stat.label }}</dt>
          <dd class="showcase__stat-value">{{ stat.value }}</dd>
        </div>
      </dl>

      <div class="showcase__actions">
        <RouterLink :to="panel.discoverRoute" class="button">
          Discover<span class="visually-hidden"> the {{ panel.name }}</span>
        </RouterLink>
        <RouterLink :to="panel.configureRoute" class="button button--solid">
          Configure<span class="visually-hidden"> the {{ panel.name }}</span>
        </RouterLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.showcase {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--space-5);
  padding-block: var(--space-8) var(--space-7);
}

.showcase__header {
  display: grid;
  justify-items: center;
  gap: var(--space-2);
  text-align: center;
}

.showcase__eyebrow {
  color: var(--accent);
}

.showcase__heading {
  font-size: var(--text-xl);
}

.showcase__tabs {
  display: flex;
  justify-content: safe center;
  gap: var(--space-1);
  width: max-content;
  max-width: calc(100% - 2 * var(--gutter));
  margin-inline: auto;
  padding: var(--space-1);
  overflow-x: auto;
  border-radius: var(--radius-pill);
  background-color: var(--surface);
}

.showcase__tab {
  flex-shrink: 0;
  min-height: var(--tap-size);
  padding-inline: var(--space-4);
  border: 0;
  border-radius: var(--radius-pill);
  background: none;
  color: var(--muted);
  font-size: var(--text-sm);
  cursor: pointer;
  transition:
    background-color var(--duration-fast) var(--ease),
    color var(--duration-fast) var(--ease);
}

.showcase__tab:hover {
  color: var(--text);
}

.showcase__tab[aria-selected='true'] {
  background-color: var(--bg);
  color: var(--text);
}

.showcase__panel {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  justify-items: center;
  gap: var(--space-5);
  text-align: center;
}

.showcase__intro {
  display: grid;
  gap: var(--space-1);
  animation: showcase-in var(--duration) var(--ease);
}

.showcase__title,
.showcase__tagline {
  font-size: var(--text-2xl);
  font-weight: var(--weight-light);
  line-height: var(--leading-tight);
  letter-spacing: var(--tracking-tight);
  text-wrap: balance;
}

.showcase__tagline {
  color: var(--muted);
}

.showcase__image {
  width: 100%;
  animation: showcase-in var(--duration-slow) var(--ease);
}

.showcase__stats {
  display: grid;
  grid-auto-columns: 1fr;
  grid-auto-flow: column;
  gap: var(--space-4);
  width: 100%;
  max-width: var(--container-max);
}

.showcase__stat {
  display: flex;
  flex-direction: column-reverse;
  gap: var(--space-1);
}

.showcase__stat-label {
  font-size: var(--text-sm);
  color: var(--muted);
}

.showcase__stat-value {
  margin: 0;
  font-size: var(--text-lg);
  font-weight: var(--weight-light);
  font-variant-numeric: tabular-nums;
}

.showcase__actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: var(--space-3);
}

@media (min-width: 48rem) {
  .showcase__stat-value {
    font-size: var(--text-xl);
  }
}

@keyframes showcase-in {
  from {
    opacity: 0;
    transform: translateY(var(--space-2));
  }
  to {
    opacity: 1;
    transform: none;
  }
}
</style>
