import { useInfiniteQuery } from '@tanstack/react-query'
import { bookQueries } from '@/features/book/bookQueries'
import type { BookSearchCondition } from '@/features/book/types'
import { useLanguage } from '@/i18n/useLanguage'
import { formatCount } from '@/utils/formatCount'

interface SearchStatusProps {
  condition: BookSearchCondition
}

export function SearchStatus({ condition }: SearchStatusProps) {
  const { messages } = useLanguage()
  const { data, isFetching } = useInfiniteQuery({
    ...bookQueries.search(condition),
    enabled: condition.query !== '',
  })

  return (
    <output className="visually-hidden">
      {data &&
        messages.search.status(formatCount(data.totalCount), data.books.length)}
      {!data && isFetching && messages.search.loading}
    </output>
  )
}
