export const CHAIR_IMAGE_DIR = 'images/chairs'
export const HERO_IMAGE = 'hero.jpg'
export const IMAGE_EXTENSION = '.jpg'
export const HERO_IMAGE_SIZE = { width: 2400, height: 1340 }
export const CARD_IMAGE_POSITION = '35% center'

export const GALLERY_VIEWS = [
  { file: 'gallery-1.jpg', view: 'side view' },
  { file: 'gallery-2.jpg', view: 'back view' },
  { file: 'gallery-3.jpg', view: 'close-up of the stitching' },
  { file: 'gallery-4.jpg', view: 'in a home office' },
]

export const IMAGE_RATIO = {
  card: '4 / 3',
  wide: '16 / 9',
  podium: '4 / 5',
  square: '1 / 1',
} as const
