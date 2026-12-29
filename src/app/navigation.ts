import { HeartIcon, SearchIcon } from '@/components/icons'

export const NAV_ITEMS = [
  { to: '/', label: '도서 검색', shortLabel: '검색', Icon: SearchIcon },
  {
    to: '/favorites',
    label: '내가 찜한 책',
    shortLabel: '찜',
    Icon: HeartIcon,
  },
] as const
