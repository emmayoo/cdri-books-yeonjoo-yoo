import { infiniteQueryOptions, type InfiniteData } from '@tanstack/react-query'
import { fetchBooks } from './fetchBooks'
import type { Book, BookSearchCondition, BookSearchPage } from './types'

const FIRST_PAGE = 1
const LAST_PAGE = 50
const STALE_TIME = 5 * 60 * 1000

function mergePages({ pages }: InfiniteData<BookSearchPage, number>) {
  const booksById = new Map<string, Book>()

  for (const book of pages.flatMap((page) => page.books)) {
    if (!booksById.has(book.id)) booksById.set(book.id, book)
  }

  return {
    books: [...booksById.values()],
    totalCount: pages[0]?.totalCount ?? 0,
  }
}

export const bookQueries = {
  search: (condition: BookSearchCondition) =>
    infiniteQueryOptions({
      queryKey: ['books', 'search', condition],
      queryFn: ({ pageParam, signal }) =>
        fetchBooks({ ...condition, page: pageParam }, signal),
      initialPageParam: FIRST_PAGE,
      getNextPageParam: ({ isLastPage }, _pages, page) =>
        isLastPage || page >= LAST_PAGE ? null : page + 1,
      select: mergePages,
      staleTime: STALE_TIME,
    }),
}
