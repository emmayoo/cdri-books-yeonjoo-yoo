import { createContext } from 'react'

export type Language = 'ko' | 'en'

export const DEFAULT_LANGUAGE: Language = 'ko'

export const LanguageContext = createContext<Language>(DEFAULT_LANGUAGE)
