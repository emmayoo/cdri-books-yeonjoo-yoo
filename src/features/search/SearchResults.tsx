import { useInfiniteQuery } from '@tanstack/react-query'
import { Button } from '@/components/Button'
import { StateMessage } from '@/components/StateMessage'
import { BookListItem } from '@/features/book/BookListItem'
import { BookListSkeleton } from '@/features/book/BookListSkeleton'
import { bookQueries } from '@/features/book/bookQueries'
import { formatCount } from '@/utils/formatCount'
import { getErrorMessage } from './errorMessages'
import styles from './SearchResults.module.css'

interface SearchResultsProps {
  query: string
  onReset: () => void
}

interface SearchSummaryProps {
  totalCount: number
}

function SearchSummary({ totalCount }: SearchSummaryProps) {
  return (
    <p className={styles.summary}>
      도서 검색 결과
      <span className={styles.count}>
        총 <span className={styles.number}>{formatCount(totalCount)}</span>건
      </span>
    </p>
  )
}

export function SearchResults({ query, onReset }: SearchResultsProps) {
  const { data, error, isFetching, refetch } = useInfiniteQuery(
    bookQueries.search({ query }),
  )

  if (data?.books.length === 0) {
    return (
      <>
        <SearchSummary totalCount={0} />
        <StateMessage
          kind="empty"
          title="검색된 결과가 없습니다."
          description={
            <>
              <strong className={styles.query}>{query}</strong>
              단어를 줄이거나 띄어쓰기를 바꿔서 다시 찾아 보세요.
            </>
          }
        >
          <Button size="large" variant="surface" onClick={onReset}>
            검색어 지우기
          </Button>
        </StateMessage>
      </>
    )
  }

  if (data) {
    return (
      <section aria-label="검색 결과">
        <SearchSummary totalCount={data.totalCount} />
        <ul className={styles.list}>
          {data.books.map((book) => (
            <BookListItem key={book.id} book={book} />
          ))}
        </ul>
      </section>
    )
  }

  if (error && !isFetching) {
    return (
      <StateMessage
        kind="error"
        title="책을 불러오지 못했어요"
        description={getErrorMessage(error)}
      >
        <Button size="large" onClick={() => refetch()}>
          다시 시도
        </Button>
      </StateMessage>
    )
  }

  return (
    <div className={styles.list}>
      <p className={styles.loading}>책을 찾고 있어요</p>
      <BookListSkeleton />
    </div>
  )
}
