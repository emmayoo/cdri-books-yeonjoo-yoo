import { useInfiniteQuery } from '@tanstack/react-query'
import type { ReactNode } from 'react'
import { Button } from '@/components/Button'
import { StateMessage } from '@/components/StateMessage'
import { BookListItem } from '@/features/book/BookListItem'
import { BookListSkeleton } from '@/features/book/BookListSkeleton'
import { bookQueries } from '@/features/book/bookQueries'
import type { Book, BookSearchCondition } from '@/features/book/types'
import { Bookshelf } from './Bookshelf'
import { BookshelfSkeleton } from './BookshelfSkeleton'
import { getErrorMessage } from './errorMessages'
import { SearchMore } from './SearchMore'
import styles from './SearchResults.module.css'
import { SearchSummary } from './SearchSummary'

const SHELF_SIZE = 10
const PAGE_SIZE = 10

interface SearchResultsProps {
  condition: BookSearchCondition
  renderFavoriteButton: (book: Book, size: 'small' | 'large') => ReactNode
  onDetailOpen: () => void
  onReset: () => void
}

export function SearchResults({
  condition,
  renderFavoriteButton,
  onDetailOpen,
  onReset,
}: SearchResultsProps) {
  const {
    data,
    error,
    fetchNextPage,
    hasNextPage,
    isFetching,
    isFetchingNextPage,
    isFetchNextPageError,
    isPlaceholderData,
    refetch,
  } = useInfiniteQuery(bookQueries.search(condition))

  const getMoreStatus = () => {
    if (!data || isPlaceholderData) return 'none'
    if (isFetchingNextPage) return 'loading'
    if (isFetchNextPageError) return 'error'
    if (hasNextPage) return isFetching ? 'none' : 'ready'
    if (data.hasUnloadedBooks) return 'limited'

    return data.books.length > PAGE_SIZE ? 'complete' : 'none'
  }

  if (data?.books.length === 0) {
    return (
      <>
        <SearchSummary totalCount={0} />
        <StateMessage
          kind="empty"
          title="검색된 결과가 없습니다."
          description={
            <>
              <strong className={styles.query}>{condition.query}</strong>
              단어를 줄이거나 띄어쓰기를 바꿔서 다시 찾아 보세요.
            </>
          }
        >
          <Button size="large" onClick={onDetailOpen}>
            상세검색으로 찾기
          </Button>
          <Button size="large" variant="surface" onClick={onReset}>
            검색어 지우기
          </Button>
        </StateMessage>
      </>
    )
  }

  if (data) {
    return (
      <div className={styles.results} aria-busy={isPlaceholderData}>
        <Bookshelf
          key={data.books[0]?.id}
          books={data.books.slice(0, SHELF_SIZE)}
          renderFavoriteButton={(book) => renderFavoriteButton(book, 'large')}
        />
        <section aria-label="검색 결과">
          <SearchSummary totalCount={data.totalCount} />
          <div className={styles.list}>
            <ul>
              {data.books.map((book) => (
                <BookListItem
                  key={book.id}
                  book={book}
                  favoriteButton={renderFavoriteButton(book, 'small')}
                />
              ))}
            </ul>
            <SearchMore
              status={getMoreStatus()}
              error={error}
              onLoadMore={() => fetchNextPage()}
            />
          </div>
        </section>
      </div>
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
    <>
      <BookshelfSkeleton />
      <p className={styles.loading}>책을 찾고 있어요</p>
      <div className={styles.list}>
        <BookListSkeleton />
      </div>
    </>
  )
}
