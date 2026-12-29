import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import {
  DEFAULT_LANGUAGE,
  LANGUAGES,
  type Language,
} from '@/i18n/LanguageContext'
import { createSafeStorage } from '@/utils/createSafeStorage'
import { getProperty } from '@/utils/getProperty'
import { syncStoreAcrossTabs } from '@/utils/syncStoreAcrossTabs'

export const THEMES = ['system', 'light', 'dark'] as const

export type Theme = (typeof THEMES)[number]

interface SettingsState {
  theme: Theme
  language: Language
  setTheme: (theme: Theme) => void
  setLanguage: (language: Language) => void
}

function findOption<T extends string>(
  options: readonly T[],
  savedState: unknown,
  name: string,
): T | undefined {
  return options.find((option) => option === getProperty(savedState, name))
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      theme: 'system',
      language: DEFAULT_LANGUAGE,
      setTheme: (theme) => set({ theme }),
      setLanguage: (language) => set({ language }),
    }),
    {
      name: 'cdri-books-settings',
      storage: createSafeStorage(() => localStorage),
      merge: (savedState, state) => ({
        ...state,
        theme: findOption(THEMES, savedState, 'theme') ?? state.theme,
        language:
          findOption(LANGUAGES, savedState, 'language') ?? state.language,
      }),
    },
  ),
)

syncStoreAcrossTabs(useSettingsStore)
