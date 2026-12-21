import { CHAIR_IMAGE_DIR, HERO_IMAGE } from '@/config/images'
import chairsData from '@/data/chairs.json'
import imageManifest from '@/data/image-manifest.json'
import type { Chair } from '@/types/chair'
import type { PriceBounds } from '@/types/filters'

const chairs: Chair[] = chairsData
const availableImages: Record<string, string[]> = imageManifest

export function getChairSlug(id: string): string {
  return id.toLowerCase()
}

export function hasChairImage(id: string, fileName: string): boolean {
  return availableImages[getChairSlug(id)]?.includes(fileName) ?? false
}

export function getChairImageUrl(id: string, fileName: string): string | null {
  if (!hasChairImage(id, fileName)) {
    return null
  }
  return `${import.meta.env.BASE_URL}${CHAIR_IMAGE_DIR}/${getChairSlug(id)}/${fileName}`
}

export function getChairHeroUrl(chair: Chair): string | null {
  return getChairImageUrl(chair.id, HERO_IMAGE)
}

export function getChairHeroAlt(chair: Chair): string {
  const color = chair.colorSchemes[0]?.name
  const colorPart = color ? ` in ${color}` : ''
  return `${chair.name}${colorPart}, studio three-quarter view`
}

export function getChairStock(chair: Chair): number {
  if (!chair.inStock) {
    return 0
  }
  return chair.colorSchemes.reduce((total, scheme) => total + scheme.stock, 0)
}

export function useChairs() {
  function getChairs(): Chair[] {
    return chairs
  }

  function getChairById(slug: string): Chair | undefined {
    return chairs.find((chair) => getChairSlug(chair.id) === getChairSlug(slug))
  }

  function getAllTags(): string[] {
    const tags = new Set(chairs.flatMap((chair) => chair.tags))
    return [...tags].sort()
  }

  function getPriceBounds(): PriceBounds {
    const prices = chairs.map((chair) => chair.basePrice)
    return { min: Math.min(...prices), max: Math.max(...prices) }
  }

  return { getChairs, getChairById, getAllTags, getPriceBounds }
}
