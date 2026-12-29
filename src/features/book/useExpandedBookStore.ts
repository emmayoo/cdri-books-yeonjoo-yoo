import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'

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
      storage: createJSONStorage(() => sessionStorage),
    },
  ),
)
