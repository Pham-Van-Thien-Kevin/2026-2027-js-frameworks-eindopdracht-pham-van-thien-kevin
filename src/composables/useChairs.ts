import chairsData from '@/data/chairs.json'
import type { Chair } from '@/types/chair'

const chairs: Chair[] = chairsData

export function getChairSlug(id: string): string {
  return id.toLowerCase()
}

export function useChairs() {
  function getChairs(): Chair[] {
    return chairs
  }

  function getChairById(slug: string): Chair | undefined {
    return chairs.find((chair) => getChairSlug(chair.id) === getChairSlug(slug))
  }

  return { getChairs, getChairById }
}
