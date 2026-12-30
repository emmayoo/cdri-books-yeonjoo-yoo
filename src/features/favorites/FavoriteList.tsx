import { useId, useState } from 'react'
import { InfiniteScrollTrigger } from '@/components/InfiniteScrollTrigger'
import { BookListItem } from '@/features/book/BookListItem'
import type { Book } from '@/features/book/types'
import { useLanguage } from '@/i18n/useLanguage'
import { FavoriteButton } from './FavoriteButton'
import styles from './FavoriteList.module.css'
import { hasBook, useFavoriteStore } from './useFavoriteStore'

interface FavoriteListProps {
  books: Book[]
}

function focusNextFavorite(item: HTMLLIElement) {
  if (!item.contains(document.activeElement)) return

  const nextItem = item.nextElementSibling ?? item.previousElementSibling

  nextItem?.querySelector<HTMLElement>('[aria-pressed]')?.focus()
}

export function FavoriteList({ books }: FavoriteListProps) {
  const { messages } = useLanguage()
  const headingId = useId()
  const [displayedBooks, setDisplayedBooks] = useState(books)
  const displayedCount = useFavoriteStore((state) => state.displayedCount)
  const showMore = useFavoriteStore((state) => state.showMore)

  if (books.some(({ id }) => !hasBook(displayedBooks, id))) {
    setDisplayedBooks(books)
  }

  const handleLeave = (bookId: string, item: HTMLLIElement) => {
    focusNextFavorite(item)
    setDisplayedBooks((currentBooks) =>
      currentBooks.filter(({ id }) => id !== bookId),
    )
  }

  if (displayedBooks.length === 0) return null

  return (
    <section className={styles.list} aria-labelledby={headingId}>
      <h2 id={headingId} className="visually-hidden">
        {messages.favorites.list}
      </h2>
      <ul>
        {displayedBooks.slice(0, displayedCount).map((book) => (
          <BookListItem
            key={book.id}
            listId="favorites"
            book={book}
            favoriteButton={<FavoriteButton book={book} />}
            isLeaving={!hasBook(books, book.id)}
            onLeave={(item) => handleLeave(book.id, item)}
          />
        ))}
      </ul>
      {displayedCount < displayedBooks.length && (
        <InfiniteScrollTrigger key={displayedCount} onReach={showMore} />
      )}
    </section>
  )
}
