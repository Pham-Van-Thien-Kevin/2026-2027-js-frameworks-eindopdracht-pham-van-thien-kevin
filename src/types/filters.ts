export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating'

export interface ChairFilters {
  q: string
  tag: string
  min: string
  max: string
  inStock: boolean
  sort: SortOption
}

export interface PriceBounds {
  min: number
  max: number
}
