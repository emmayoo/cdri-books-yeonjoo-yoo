import { useInfiniteQuery } from '@tanstack/react-query'
import { SegmentedControl } from '@/components/SegmentedControl'
import { bookQueries } from '@/features/book/bookQueries'
import type { BookSearchCondition, BookSort } from '@/features/book/types'
import { useLanguage } from '@/i18n/useLanguage'

const SORTS = ['accuracy', 'latest'] as const

interface SearchSortProps {
  condition: BookSearchCondition
  onSortChange: (sort: BookSort) => void
}

export function SearchSort({ condition, onSortChange }: SearchSortProps) {
  const { messages } = useLanguage()
  const { data, isLoadingError } = useInfiniteQuery(
    bookQueries.search(condition),
  )

  if (isLoadingError || data?.books.length === 0) return null

  return (
    <SegmentedControl
      label={messages.search.sort}
      value={condition.sort ?? 'accuracy'}
      options={SORTS.map((sort) => ({
        value: sort,
        label: messages.search.sorts[sort],
      }))}
      onValueChange={onSortChange}
    />
  )
}
