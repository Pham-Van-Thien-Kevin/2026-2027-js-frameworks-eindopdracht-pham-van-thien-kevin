import { computed } from 'vue'
import {
  useRoute,
  useRouter,
  type LocationQuery,
  type LocationQueryRaw,
  type LocationQueryValue,
} from 'vue-router'
import type { Chair } from '@/types/chair'
import type { ChairFilters, SortOption } from '@/types/filters'

export const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price, low to high' },
  { value: 'price-desc', label: 'Price, high to low' },
  { value: 'rating', label: 'Highest rated' },
]

const DEFAULT_SORT: SortOption = 'featured'
const TRUE_VALUE = 'true'

const COMPARE: Record<SortOption, (a: Chair, b: Chair) => number> = {
  featured: () => 0,
  'price-asc': (a, b) => a.basePrice - b.basePrice,
  'price-desc': (a, b) => b.basePrice - a.basePrice,
  rating: (a, b) => b.rating - a.rating,
}

function readString(value: LocationQueryValue | LocationQueryValue[] | undefined): string {
  return typeof value === 'string' ? value : ''
}

function isSortOption(value: string): value is SortOption {
  return SORT_OPTIONS.some((option) => option.value === value)
}

function toNumber(value: string): number | null {
  const number = Number(value)
  return value.trim() !== '' && Number.isFinite(number) ? number : null
}

function parseFilters(query: LocationQuery): ChairFilters {
  const sort = readString(query.sort)

  return {
    q: readString(query.q),
    tag: readString(query.tag),
    min: readString(query.min),
    max: readString(query.max),
    inStock: readString(query.inStock) === TRUE_VALUE,
    sort: isSortOption(sort) ? sort : DEFAULT_SORT,
  }
}

function toQuery(filters: ChairFilters): LocationQueryRaw {
  const query: LocationQueryRaw = {}

  if (filters.q) {
    query.q = filters.q
  }
  if (filters.tag) {
    query.tag = filters.tag
  }
  if (filters.min) {
    query.min = filters.min
  }
  if (filters.max) {
    query.max = filters.max
  }
  if (filters.inStock) {
    query.inStock = TRUE_VALUE
  }
  if (filters.sort !== DEFAULT_SORT) {
    query.sort = filters.sort
  }
  return query
}

function matchesFilters(chair: Chair, filters: ChairFilters): boolean {
  const words = filters.q.toLowerCase().split(' ').filter(Boolean)
  const min = toNumber(filters.min)
  const max = toNumber(filters.max)
  const searchable = [chair.name, chair.brand, chair.tagline, ...chair.tags].join(' ').toLowerCase()

  return (
    words.every((word) => searchable.includes(word)) &&
    (!filters.tag || chair.tags.includes(filters.tag)) &&
    (min === null || chair.basePrice >= min) &&
    (max === null || chair.basePrice <= max) &&
    (!filters.inStock || chair.inStock)
  )
}

export function useChairFilters(chairs: Chair[]) {
  const route = useRoute()
  const router = useRouter()

  const filters = computed({
    get: () => parseFilters(route.query),
    set: (next: ChairFilters) => {
      router.replace({ query: toQuery(next) })
    },
  })

  const filteredChairs = computed(() =>
    chairs
      .filter((chair) => matchesFilters(chair, filters.value))
      .sort(COMPARE[filters.value.sort]),
  )

  function resetFilters() {
    router.replace({ query: {} })
  }

  return { filters, filteredChairs, resetFilters }
}
