import { HeartIcon, SearchIcon } from '@/components/icons'

export const NAV_ITEMS = [
  { id: 'search', to: '/', Icon: SearchIcon },
  { id: 'favorites', to: '/favorites', Icon: HeartIcon },
] as const
