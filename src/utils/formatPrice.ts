import type { Language } from '@/i18n/LanguageContext'
import { formatCount } from './formatCount'

export function formatPrice(price: number, language: Language): string {
  return language === 'ko'
    ? `${formatCount(price)}원`
    : `₩${formatCount(price)}`
}
