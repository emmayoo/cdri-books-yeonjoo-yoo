import { useQuery } from '@tanstack/react-query'
import { bookQueries } from '@/features/book/bookQueries'
import type { Book } from '@/features/book/types'
import { useDebouncedValue } from '@/hooks/useDebouncedValue'

const MIN_QUERY_LENGTH = 2
const DEBOUNCE_DELAY = 300

export function useSuggestions(query: string, isActive: boolean): Book[] {
  const debouncedQuery = useDebouncedValue(query, DEBOUNCE_DELAY)
  const isEnabled = isActive && query.length >= MIN_QUERY_LENGTH
  const { data = [] } = useQuery({
    ...bookQueries.suggestions(debouncedQuery),
    enabled: isEnabled && debouncedQuery.length >= MIN_QUERY_LENGTH,
  })

  return isEnabled ? data : []
}
