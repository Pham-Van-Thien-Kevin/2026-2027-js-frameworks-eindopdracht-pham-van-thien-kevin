import { LAB_IMAGE_DIR } from '@/config/images'
import type { GalleryImage, GalleryView } from '@/types/ui'

export function getLabImage(view: GalleryView): GalleryImage {
  return {
    src: `${import.meta.env.BASE_URL}${LAB_IMAGE_DIR}/${view.file}`,
    alt: view.description,
  }
}
