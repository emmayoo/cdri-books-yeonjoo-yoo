import type { Language } from '@/i18n/LanguageContext'
import { EMPTY_TEXT } from './emptyText'

export function formatYearMonth(
  date: string | null,
  language: Language,
): string {
  if (date === null) return EMPTY_TEXT

  return new Intl.DateTimeFormat(language, {
    year: 'numeric',
    month: 'long',
    timeZone: 'UTC',
  }).format(new Date(date))
}
