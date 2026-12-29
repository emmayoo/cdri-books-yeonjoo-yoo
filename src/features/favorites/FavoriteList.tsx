import { useState } from 'react'
import { InfiniteScrollTrigger } from '@/components/InfiniteScrollTrigger'
import { BookListItem } from '@/features/book/BookListItem'
import type { Book } from '@/features/book/types'
import { FavoriteButton } from './FavoriteButton'
import styles from './FavoriteList.module.css'
import { hasBook } from './useFavoriteStore'

const PAGE_SIZE = 10

interface FavoriteListProps {
  books: Book[]
}

function focusNextFavorite(item: HTMLLIElement) {
  if (!item.contains(document.activeElement)) return

  const nextItem = item.nextElementSibling ?? item.previousElementSibling

  nextItem?.querySelector<HTMLElement>('[aria-pressed]')?.focus()
}

export function FavoriteList({ books }: FavoriteListProps) {
  const [displayedBooks, setDisplayedBooks] = useState(books)
  const [displayedCount, setDisplayedCount] = useState(PAGE_SIZE)

  if (books.some(({ id }) => !hasBook(displayedBooks, id))) {
    setDisplayedBooks(books)
  }

  const handleLeave = (bookId: string, item: HTMLLIElement) => {
    focusNextFavorite(item)
    setDisplayedBooks(displayedBooks.filter(({ id }) => id !== bookId))
  }

  if (displayedBooks.length === 0) return null

  return (
    <section className={styles.list} aria-label="찜한 책 목록">
      <ul>
        {displayedBooks.slice(0, displayedCount).map((book) => (
          <BookListItem
            key={book.id}
            book={book}
            favoriteButton={<FavoriteButton book={book} />}
            isLeaving={!hasBook(books, book.id)}
            onLeave={(item) => handleLeave(book.id, item)}
          />
        ))}
      </ul>
      {displayedCount < displayedBooks.length && (
        <InfiniteScrollTrigger
          key={displayedCount}
          onReach={() => setDisplayedCount(displayedCount + PAGE_SIZE)}
        />
      )}
    </section>
  )
}
