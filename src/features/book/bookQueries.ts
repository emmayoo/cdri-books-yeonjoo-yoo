import {
  infiniteQueryOptions,
  queryOptions,
  type InfiniteData,
} from '@tanstack/react-query'
import { fetchBooks } from './fetchBooks'
import { isContinuedQuery } from './isContinuedQuery'
import type { Book, BookSearchCondition, BookSearchPage } from './types'

const FIRST_PAGE = 1
const LAST_PAGE = 50
const SUGGESTION_SIZE = 5
const SUGGESTION_STALE_TIME = 5 * 60 * 1000
const SEARCH_CACHE_TIME = 30 * 60 * 1000

function mergePages({ pages }: InfiniteData<BookSearchPage, number>) {
  const booksById = new Map<string, Book>()

  for (const book of pages.flatMap((page) => page.books)) {
    if (!booksById.has(book.id)) booksById.set(book.id, book)
  }

  const totalCount = pages[0]?.totalCount ?? 0
  const loadedCount = pages.reduce((sum, page) => sum + page.books.length, 0)

  return {
    books: [...booksById.values()],
    totalCount,
    hasUnloadedBooks: loadedCount < totalCount,
  }
}

function pickUniqueTitles({ books }: BookSearchPage) {
  return books.filter(
    ({ title }, index) =>
      books.findIndex((book) => book.title === title) === index,
  )
}

export const bookQueries = {
  search: (condition: BookSearchCondition) =>
    infiniteQueryOptions({
      queryKey: ['books', 'search', condition] as const,
      queryFn: ({ pageParam, signal }) =>
        fetchBooks({ ...condition, page: pageParam }, signal),
      initialPageParam: FIRST_PAGE,
      getNextPageParam: ({ isLastPage }, _pages, page) =>
        isLastPage || page >= LAST_PAGE ? null : page + 1,
      select: mergePages,
      staleTime: Infinity,
      gcTime: SEARCH_CACHE_TIME,
      placeholderData: (previousData, previousQuery) =>
        previousQuery?.queryKey[2].query === condition.query &&
        previousQuery.queryKey[2].target === condition.target
          ? previousData
          : undefined,
    }),
  suggestions: (query: string) =>
    queryOptions({
      queryKey: ['books', 'suggestions', query] as const,
      queryFn: ({ signal }) =>
        fetchBooks(
          { query, target: 'title', page: FIRST_PAGE, size: SUGGESTION_SIZE },
          signal,
        ),
      select: pickUniqueTitles,
      staleTime: SUGGESTION_STALE_TIME,
      placeholderData: (previousData, previousQuery) =>
        previousQuery && isContinuedQuery(query, previousQuery.queryKey[2])
          ? previousData
          : undefined,
      retry: false,
    }),
}
