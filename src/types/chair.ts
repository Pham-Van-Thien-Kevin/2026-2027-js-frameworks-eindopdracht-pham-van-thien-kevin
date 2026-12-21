export interface Shipping {
  cost: number
  days: number
  assemblyRequired: boolean
}

export interface Upholstery {
  material: string
  priceDelta: number
  stock: number
}

export interface ColorScheme {
  name: string
  main: string
  accent: string
  stock: number
}

export interface SizeFit {
  size: string
  userHeightCm: string
  maxLoadKg: number
  priceDelta: number
}

export interface Extra {
  name: string
  price: number
  stock: number
}

export interface Warranty {
  years: number
  frameYears: number
}

export interface Assembly {
  minutes: number
  people: number
  toolsIncluded: boolean
  steps: string[]
}

export interface ReturnPolicy {
  days: number
  freeReturns: boolean
  returnShippingCost: number
}

export interface Chair {
  id: string
  name: string
  brand: string
  tagline: string
  description: string
  category: string
  basePrice: number
  currency: string
  rating: number
  reviewCount: number
  tags: string[]
  inStock: boolean
  shipping: Shipping
  upholstery: Upholstery[]
  colorSchemes: ColorScheme[]
  sizeFit: SizeFit[]
  extras: Extra[]
  specifications: Record<string, string>
  highlights: string[]
  imageHints: string[]
  paymentOptions: string[]
  warranty: Warranty
  assembly: Assembly
  returnPolicy: ReturnPolicy
}
