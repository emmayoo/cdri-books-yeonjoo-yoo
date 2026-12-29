import { useInfiniteQuery } from '@tanstack/react-query'
import { SegmentedControl } from '@/components/SegmentedControl'
import { bookQueries } from '@/features/book/bookQueries'
import type { BookSearchCondition, BookSort } from '@/features/book/types'

const SORT_OPTIONS = [
  { value: 'accuracy', label: '정확도순' },
  { value: 'latest', label: '최신순' },
] as const

interface SearchSortProps {
  condition: BookSearchCondition
  onSortChange: (sort: BookSort) => void
}

export function SearchSort({ condition, onSortChange }: SearchSortProps) {
  const { data, isLoadingError } = useInfiniteQuery(
    bookQueries.search(condition),
  )

  if (isLoadingError || data?.books.length === 0) return null

  return (
    <SegmentedControl
      label="정렬"
      value={condition.sort ?? 'accuracy'}
      options={SORT_OPTIONS}
      onValueChange={onSortChange}
    />
  )
}
