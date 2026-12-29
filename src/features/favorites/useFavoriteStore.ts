import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { isBook } from '@/features/book/isBook'
import type { Book } from '@/features/book/types'
import { createSafeStorage } from '@/utils/createSafeStorage'
import { getValidItems } from '@/utils/getValidItems'
import { syncStoreAcrossTabs } from '@/utils/syncStoreAcrossTabs'

const PAGE_SIZE = 10

interface FavoriteChange {
  type: 'added' | 'removed'
  book: Book
  count: number
  previousBooks: Book[]
}

interface FavoriteState {
  books: Book[]
  displayedCount: number
  lastChange: FavoriteChange | null
  toggleFavorite: (book: Book) => void
  showMore: () => void
  undoLastChange: () => void
  clearLastChange: () => void
}

export function hasBook(books: Book[], bookId: string): boolean {
  return books.some(({ id }) => id === bookId)
}

type FavoriteUpdate = Pick<FavoriteState, 'books' | 'lastChange'>

function addBook(books: Book[], book: Book): FavoriteUpdate {
  return {
    books: [book, ...books],
    lastChange: { type: 'added', book, count: 1, previousBooks: books },
  }
}

function removeBook(
  books: Book[],
  book: Book,
  lastChange: FavoriteChange | null,
): FavoriteUpdate {
  const previousRemoval = lastChange?.type === 'removed' ? lastChange : null

  return {
    books: books.filter(({ id }) => id !== book.id),
    lastChange: {
      type: 'removed',
      book,
      count: (previousRemoval?.count ?? 0) + 1,
      previousBooks: previousRemoval?.previousBooks ?? books,
    },
  }
}

export const useFavoriteStore = create<FavoriteState>()(
  persist(
    (set) => ({
      books: [],
      displayedCount: PAGE_SIZE,
      lastChange: null,
      toggleFavorite: (book) =>
        set(({ books, lastChange }) =>
          hasBook(books, book.id)
            ? removeBook(books, book, lastChange)
            : addBook(books, book),
        ),
      showMore: () =>
        set(({ displayedCount }) => ({
          displayedCount: displayedCount + PAGE_SIZE,
        })),
      undoLastChange: () =>
        set(({ books, lastChange }) => ({
          books: lastChange?.previousBooks ?? books,
          lastChange: null,
        })),
      clearLastChange: () => set({ lastChange: null }),
    }),
    {
      name: 'cdri-books-favorites',
      storage: createSafeStorage(() => localStorage),
      partialize: ({ books }) => ({ books }),
      merge: (savedState, state) => ({
        ...state,
        books: getValidItems(savedState, 'books', isBook),
        lastChange: null,
      }),
    },
  ),
)

syncStoreAcrossTabs(useFavoriteStore)
