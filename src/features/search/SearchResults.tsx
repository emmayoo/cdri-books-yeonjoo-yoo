import { useInfiniteQuery } from '@tanstack/react-query'
import type { ReactNode } from 'react'
import { Button } from '@/components/Button'
import { StateMessage } from '@/components/StateMessage'
import { BookListItem } from '@/features/book/BookListItem'
import { BookListSkeleton } from '@/features/book/BookListSkeleton'
import { bookQueries } from '@/features/book/bookQueries'
import type { Book, BookSearchCondition } from '@/features/book/types'
import { useLanguage } from '@/i18n/useLanguage'
import { Bookshelf } from './Bookshelf'
import { BookshelfSkeleton } from './BookshelfSkeleton'
import { getSearchErrorReason, isRetryable } from './getSearchErrorReason'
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
  const { messages } = useLanguage()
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
          title={messages.search.emptyTitle}
          description={
            <>
              <strong className={styles.query}>{condition.query}</strong>
              {messages.search.emptyDescription}
            </>
          }
        >
          <Button size="large" onClick={onDetailOpen}>
            {messages.search.tryDetail}
          </Button>
          <Button size="large" variant="surface" onClick={onReset}>
            {messages.search.clearQuery}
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
        <section aria-label={messages.search.results}>
          <SearchSummary totalCount={data.totalCount} />
          <div className={styles.list}>
            <ul>
              {data.books.map((book) => (
                <BookListItem
                  key={book.id}
                  listId="search"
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
    const reason = getSearchErrorReason(error)

    return (
      <StateMessage
        kind="error"
        title={messages.search.errorTitle}
        description={messages.error.reasons[reason]}
      >
        {isRetryable(reason) && (
          <Button size="large" onClick={() => refetch()}>
            {messages.search.retry}
          </Button>
        )}
      </StateMessage>
    )
  }

  return (
    <>
      <BookshelfSkeleton />
      <p className={styles.loading}>{messages.search.loading}</p>
      <div className={styles.list}>
        <BookListSkeleton />
      </div>
    </>
  )
}
