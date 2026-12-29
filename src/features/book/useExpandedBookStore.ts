import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { createSafeStorage } from '@/utils/createSafeStorage'
import { getValidItems } from '@/utils/getValidItems'
import { isString } from '@/utils/isString'

interface ExpandedBookState {
  bookIds: string[]
  toggleBook: (bookId: string) => void
}

export const useExpandedBookStore = create<ExpandedBookState>()(
  persist(
    (set) => ({
      bookIds: [],
      toggleBook: (bookId) =>
        set(({ bookIds }) => ({
          bookIds: bookIds.includes(bookId)
            ? bookIds.filter((id) => id !== bookId)
            : [...bookIds, bookId],
        })),
    }),
    {
      name: 'cdri-books-expanded-books',
      storage: createSafeStorage(() => sessionStorage),
      merge: (savedState, state) => ({
        ...state,
        bookIds: getValidItems(savedState, 'bookIds', isString),
      }),
    },
  ),
)
