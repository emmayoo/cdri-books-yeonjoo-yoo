import type { Language } from '@/i18n/LanguageContext'
import { EMPTY_TEXT } from './emptyText'

function createFormatter(language: Language) {
  return new Intl.DateTimeFormat(language, {
    year: 'numeric',
    month: 'long',
    timeZone: 'UTC',
  })
}

const FORMATTERS: Record<Language, Intl.DateTimeFormat> = {
  ko: createFormatter('ko'),
  en: createFormatter('en'),
}

export function formatYearMonth(
  date: string | null,
  language: Language,
): string {
  if (date === null) return EMPTY_TEXT

  return FORMATTERS[language].format(new Date(date))
}
