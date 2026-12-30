import { useQuery } from '@tanstack/react-query'
import { bookQueries } from '@/features/book/bookQueries'
import { isContinuedQuery } from '@/features/book/isContinuedQuery'
import type { Book } from '@/features/book/types'
import { useDebouncedValue } from '@/hooks/useDebouncedValue'

const MIN_QUERY_LENGTH = 2
const DEBOUNCE_DELAY = 300

interface UseSuggestionsParams {
  query: string
  appliedQuery: string
  isOpen: boolean
}

export function useSuggestions({
  query,
  appliedQuery,
  isOpen,
}: UseSuggestionsParams): Book[] {
  const debouncedQuery = useDebouncedValue(query, DEBOUNCE_DELAY)
  const isEnabled =
    isOpen && query !== appliedQuery && query.length >= MIN_QUERY_LENGTH
  const { data = [] } = useQuery({
    ...bookQueries.suggestions(debouncedQuery),
    enabled:
      isEnabled &&
      debouncedQuery !== appliedQuery &&
      debouncedQuery.length >= MIN_QUERY_LENGTH,
  })

  return isEnabled && isContinuedQuery(query, debouncedQuery) ? data : []
}
