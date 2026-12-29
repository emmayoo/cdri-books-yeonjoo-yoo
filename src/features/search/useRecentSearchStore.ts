import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { createSafeStorage } from '@/utils/createSafeStorage'
import { getValidItems } from '@/utils/getValidItems'
import { isString } from '@/utils/isString'
import { syncStoreAcrossTabs } from '@/utils/syncStoreAcrossTabs'
import {
  isDetailSearchTerm,
  type DetailSearchTerm,
  type SearchTerm,
} from './searchTargets'

const MAX_RECENT_COUNT = 8

interface RecentSearchState {
  queries: string[]
  details: DetailSearchTerm[]
  saveSearch: (term: SearchTerm) => void
  removeQuery: (query: string) => void
  removeDetail: (detail: DetailSearchTerm) => void
  clearQueries: () => void
  clearDetails: () => void
}

function excludeQuery(queries: string[], query: string) {
  return queries.filter((item) => item !== query)
}

function excludeDetail(
  details: DetailSearchTerm[],
  { query, target }: DetailSearchTerm,
) {
  return details.filter(
    (item) => item.query !== query || item.target !== target,
  )
}

export const useRecentSearchStore = create<RecentSearchState>()(
  persist(
    (set) => ({
      queries: [],
      details: [],
      saveSearch: ({ query, target }) =>
        set(({ queries, details }) => {
          if (!target) {
            return {
              queries: [query, ...excludeQuery(queries, query)].slice(
                0,
                MAX_RECENT_COUNT,
              ),
            }
          }

          const detail = { query, target }

          return {
            details: [detail, ...excludeDetail(details, detail)].slice(
              0,
              MAX_RECENT_COUNT,
            ),
          }
        }),
      removeQuery: (query) =>
        set(({ queries }) => ({ queries: excludeQuery(queries, query) })),
      removeDetail: (detail) =>
        set(({ details }) => ({ details: excludeDetail(details, detail) })),
      clearQueries: () => set({ queries: [] }),
      clearDetails: () => set({ details: [] }),
    }),
    {
      name: 'cdri-books-recent-searches',
      storage: createSafeStorage(() => localStorage),
      partialize: ({ queries, details }) => ({ queries, details }),
      merge: (savedState, state) => ({
        ...state,
        queries: getValidItems(savedState, 'queries', isString),
        details: getValidItems(savedState, 'details', isDetailSearchTerm),
      }),
    },
  ),
)

syncStoreAcrossTabs(useRecentSearchStore)
