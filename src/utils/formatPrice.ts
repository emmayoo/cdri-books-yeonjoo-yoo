import type { Language } from '@/i18n/LanguageContext'
import { EMPTY_TEXT } from './emptyText'
import { formatCount } from './formatCount'

export function formatPrice(price: number | null, language: Language): string {
  if (price === null) return EMPTY_TEXT

  return language === 'ko'
    ? `${formatCount(price)}원`
    : `₩${formatCount(price)}`
}
