export interface NewCartItem {
  chairId: string
  name: string
  brand: string
  configuration: string[]
  unitPrice: number
  currency: string
  imageSrc: string | null
}

export interface CartItem extends NewCartItem {
  key: string
  quantity: number
}
