<script setup lang="ts">
import { computed } from 'vue'
import { SORT_OPTIONS } from '@/composables/useChairFilters'
import type { ChairFilters, PriceBounds } from '@/types/filters'

const props = defineProps<{
  filters: ChairFilters
  tags: string[]
  priceBounds: PriceBounds
}>()

const emit = defineEmits<{
  'update:filters': [filters: ChairFilters]
}>()

function filterField<K extends keyof ChairFilters>(key: K) {
  return computed({
    get: () => props.filters[key],
    set: (value: ChairFilters[K]) => {
      emit('update:filters', { ...props.filters, [key]: value })
    },
  })
}

const query = filterField('q')
const tag = filterField('tag')
const min = filterField('min')
const max = filterField('max')
const inStock = filterField('inStock')
const sort = filterField('sort')

const minPlaceholder = computed(() => String(props.priceBounds.min))
const maxPlaceholder = computed(() => String(props.priceBounds.max))
</script>

<template>
  <form class="filters" role="search" aria-label="Filter chairs" @submit.prevent>
    <div class="filters__field filters__field--search">
      <label class="label" for="filter-q">Search</label>
      <input
        id="filter-q"
        v-model="query"
        class="filters__input"
        type="search"
        placeholder="Name, brand or feature"
      />
    </div>

    <div class="filters__field">
      <label class="label" for="filter-tag">Category</label>
      <select id="filter-tag" v-model="tag" class="filters__input">
        <option value="">All chairs</option>
        <option v-for="option in tags" :key="option" :value="option">{{ option }}</option>
      </select>
    </div>

    <fieldset class="filters__field filters__price">
      <legend class="label">Price in EUR</legend>
      <div class="filters__range">
        <label class="visually-hidden" for="filter-min">Minimum price</label>
        <input
          id="filter-min"
          v-model="min"
          class="filters__input"
          type="text"
          inputmode="numeric"
          :placeholder="minPlaceholder"
        />
        <span class="filters__dash" aria-hidden="true">&ndash;</span>
        <label class="visually-hidden" for="filter-max">Maximum price</label>
        <input
          id="filter-max"
          v-model="max"
          class="filters__input"
          type="text"
          inputmode="numeric"
          :placeholder="maxPlaceholder"
        />
      </div>
    </fieldset>

    <div class="filters__field">
      <label class="label" for="filter-sort">Sort by</label>
      <select id="filter-sort" v-model="sort" class="filters__input">
        <option v-for="option in SORT_OPTIONS" :key="option.value" :value="option.value">
          {{ option.label }}
        </option>
      </select>
    </div>

    <label class="filters__check">
      <input v-model="inStock" class="filters__checkbox" type="checkbox" />
      <span class="label">In stock only</span>
    </label>
  </form>
</template>

<style scoped>
.filters {
  display: grid;
  gap: var(--space-4);
  padding-block: var(--space-5);
  margin-bottom: var(--space-6);
  border-block: var(--border);
}

.filters__field {
  display: grid;
  gap: var(--space-2);
  min-width: 0;
  padding: 0;
  border: 0;
  color: var(--muted);
}

.filters__input {
  width: 100%;
  min-height: var(--tap-size);
  padding: var(--space-2) 0;
  border: 0;
  border-bottom: var(--border);
  border-radius: 0;
  background-color: transparent;
  color: var(--text);
  transition: border-color var(--duration) var(--ease);
}

.filters__input:hover,
.filters__input:focus {
  border-color: var(--accent);
}

.filters__input::placeholder {
  color: var(--muted);
}

.filters__input option {
  background-color: var(--surface);
}

.filters__range {
  display: flex;
  align-items: center;
  gap: var(--space-3);
}

.filters__dash {
  color: var(--muted);
}

.filters__check {
  display: flex;
  min-height: var(--tap-size);
  align-items: center;
  gap: var(--space-3);
  align-self: end;
  padding-block: var(--space-2);
  color: var(--text);
  cursor: pointer;
}

.filters__checkbox {
  width: var(--space-3);
  height: var(--space-3);
  accent-color: var(--accent);
}

@media (min-width: 40rem) {
  .filters {
    grid-template-columns: repeat(2, 1fr);
  }

  .filters__field--search {
    grid-column: 1 / -1;
  }
}

@media (min-width: 64rem) {
  .filters {
    grid-template-columns: 2fr repeat(3, 1fr) auto;
    align-items: end;
  }

  .filters__field--search {
    grid-column: auto;
  }
}
</style>
