import { useInfiniteQuery } from '@tanstack/react-query'
import { bookQueries } from '@/features/book/bookQueries'
import { formatCount } from '@/utils/formatCount'

interface SearchStatusProps {
  query: string
}

export function SearchStatus({ query }: SearchStatusProps) {
  const { data, isFetching } = useInfiniteQuery({
    ...bookQueries.search({ query }),
    enabled: query !== '',
  })

  return (
    <output className="visually-hidden">
      {data && `검색 결과 총 ${formatCount(data.totalCount)}건`}
      {!data && isFetching && '책을 찾고 있어요'}
    </output>
  )
}
