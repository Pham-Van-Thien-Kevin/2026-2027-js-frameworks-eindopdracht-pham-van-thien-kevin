import { CHAIR_IMAGE_DIR, GALLERY_VIEWS, HERO_IMAGE, IMAGE_EXTENSION } from '@/config/images'
import { FLAGSHIP_CHAIR_IDS } from '@/config/site'
import chairsData from '@/data/chairs.json'
import imageManifest from '@/data/image-manifest.json'
import type { Chair } from '@/types/chair'
import type { PriceBounds } from '@/types/filters'
import type { GalleryImage, GalleryView } from '@/types/ui'
import { toKebabCase } from '@/utils/format'

const chairs: Chair[] = chairsData
const availableImages: Record<string, string[]> = imageManifest

export function getChairSlug(id: string): string {
  return id.toLowerCase()
}

export function getChairRoute(chair: Chair, hash = '') {
  return { name: 'chair-detail', params: { id: getChairSlug(chair.id) }, hash }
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

function getLeadImage(chair: Chair, colorName: string | null): GalleryImage {
  const colorSrc = colorName
    ? getChairImageUrl(chair.id, `${toKebabCase(colorName)}${IMAGE_EXTENSION}`)
    : null

  if (colorSrc && colorName) {
    return { src: colorSrc, alt: `${chair.name} in ${colorName}` }
  }
  return { src: getChairHeroUrl(chair), alt: getChairHeroAlt(chair) }
}

export function getChairViewImage(chair: Chair, view: GalleryView): GalleryImage {
  return {
    src: getChairImageUrl(chair.id, view.file),
    alt: `${chair.name}, ${view.description}`,
  }
}

export function getGalleryImages(chair: Chair, colorName: string | null): GalleryImage[] {
  const views = Object.values(GALLERY_VIEWS)
    .map((view) => getChairViewImage(chair, view))
    .filter((image) => image.src !== null)

  return [getLeadImage(chair, colorName), ...views]
}

export function hasStock(item: { stock: number }): boolean {
  return item.stock > 0
}

export function getChairStock(chair: Chair): number {
  if (!chair.inStock) {
    return 0
  }
  return chair.colorSchemes.reduce((total, scheme) => total + scheme.stock, 0)
}

function getChairFeatureText(chair: Chair): string {
  return [
    chair.description,
    ...chair.highlights,
    ...Object.values(chair.specifications),
    ...chair.upholstery.map((item) => item.material),
    ...chair.extras.map((extra) => extra.name),
  ]
    .join(' ')
    .toLowerCase()
}

export function useChairs() {
  function getChairs(): Chair[] {
    return chairs
  }

  function getChairById(slug: string): Chair | undefined {
    return chairs.find((chair) => getChairSlug(chair.id) === getChairSlug(slug))
  }

  function getFlagshipChairs(): Chair[] {
    return FLAGSHIP_CHAIR_IDS.map((id) => getChairById(id)).filter((chair) => chair !== undefined)
  }

  function getChairsWithFeature(keyword: string): Chair[] {
    const term = keyword.toLowerCase()
    return chairs.filter((chair) => getChairFeatureText(chair).includes(term))
  }

  function getAllTags(): string[] {
    const tags = new Set(chairs.flatMap((chair) => chair.tags))
    return [...tags].sort()
  }

  function getPriceBounds(): PriceBounds {
    const prices = chairs.map((chair) => chair.basePrice)
    return { min: Math.min(...prices), max: Math.max(...prices) }
  }

  function countSharedTags(chair: Chair, other: Chair): number {
    return other.tags.filter((tag) => chair.tags.includes(tag)).length
  }

  function getRelatedChairs(chair: Chair, count: number): Chair[] {
    return chairs
      .filter((other) => other.id !== chair.id)
      .sort((a, b) => countSharedTags(chair, b) - countSharedTags(chair, a))
      .slice(0, count)
  }

  return {
    getChairs,
    getChairById,
    getFlagshipChairs,
    getChairsWithFeature,
    getAllTags,
    getPriceBounds,
    getRelatedChairs,
  }
}
