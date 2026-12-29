import { useInfiniteQuery } from '@tanstack/react-query'
import { bookQueries } from '@/features/book/bookQueries'
import type { BookSearchCondition } from '@/features/book/types'
import { formatCount } from '@/utils/formatCount'

interface SearchStatusProps {
  condition: BookSearchCondition
}

export function SearchStatus({ condition }: SearchStatusProps) {
  const { data, isFetching } = useInfiniteQuery({
    ...bookQueries.search(condition),
    enabled: condition.query !== '',
  })

  return (
    <output className="visually-hidden">
      {data && `검색 결과 총 ${formatCount(data.totalCount)}건`}
      {data && data.books.length > 0 && ` 중 ${data.books.length}권 표시`}
      {!data && isFetching && '책을 찾고 있어요'}
    </output>
  )
}
