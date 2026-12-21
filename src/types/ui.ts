import type { RouteLocationRaw } from 'vue-router'

export interface NavLink {
  label: string
  to: RouteLocationRaw
}

export interface SelectOption {
  value: string
  label: string
  detail?: string
  priceDelta: number
  disabled: boolean
}

export interface PriceLine {
  label: string
  amount: number
}

export interface PriceBreakdown {
  currency: string
  basePrice: number
  lines: PriceLine[]
  total: number
  shippingCost: number
  shippingDays: number
}

export interface GalleryView {
  file: string
  description: string
}

export interface GalleryImage {
  src: string | null
  alt: string
}

export interface StatItem {
  label: string
  value: string
}

export interface InfoItem {
  title: string
  lines: string[]
}
