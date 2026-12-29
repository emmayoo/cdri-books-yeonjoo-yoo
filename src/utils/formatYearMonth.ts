import type { Language } from '@/i18n/LanguageContext'

export function formatYearMonth(date: string, language: Language): string {
  return new Intl.DateTimeFormat(language, {
    year: 'numeric',
    month: 'long',
    timeZone: 'UTC',
  }).format(new Date(date))
}
