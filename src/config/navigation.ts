import { COLLECTION_HASH, FLAGSHIPS_HASH } from '@/config/site'
import type { NavLink } from '@/types/ui'

export const NAV_LINKS: NavLink[] = [
  { label: 'Flagships', to: { name: 'home', hash: FLAGSHIPS_HASH } },
  { label: 'Collection', to: { name: 'home', hash: COLLECTION_HASH } },
  { label: 'About', to: { name: 'about' } },
]
