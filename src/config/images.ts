export const CHAIR_IMAGE_DIR = 'images/chairs'
export const HERO_IMAGE = 'hero.jpg'
export const LAB_IMAGE_DIR = 'images/lab'
export const IMAGE_EXTENSION = '.jpg'
export const HERO_IMAGE_SIZE = { width: 2400, height: 1340 }
export const CARD_IMAGE_POSITION = '35% center'

export const GALLERY_VIEWS = {
  side: { file: 'gallery-1.jpg', description: 'side view' },
  back: { file: 'gallery-2.jpg', description: 'back view' },
  stitching: { file: 'gallery-3.jpg', description: 'close-up of the stitching' },
  office: { file: 'gallery-4.jpg', description: 'in a home office' },
}

export const IMAGE_RATIO = {
  card: '4 / 3',
  wide: '16 / 9',
  podium: '4 / 5',
  square: '1 / 1',
} as const
