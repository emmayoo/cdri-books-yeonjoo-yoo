import { createContext } from 'react'

export const LANGUAGES = ['ko', 'en'] as const

export type Language = (typeof LANGUAGES)[number]

export const DEFAULT_LANGUAGE: Language = 'ko'

export const LanguageContext = createContext<Language>(DEFAULT_LANGUAGE)
