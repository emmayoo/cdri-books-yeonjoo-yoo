import type { CSSProperties, ReactNode } from 'react'
import { ButtonLink } from '@/components/ButtonLink'
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  PauseIcon,
  PlayIcon,
} from '@/components/icons'
import { BookCover } from '@/features/book/BookCover'
import type { Book } from '@/features/book/types'
import { useLanguage } from '@/i18n/useLanguage'
import { EMPTY_TEXT } from '@/utils/emptyText'
import { formatPrice } from '@/utils/formatPrice'
import styles from './Bookshelf.module.css'
import { getShelfOffset, getShelfPosition } from './getShelfPosition'
import { ROTATION_INTERVAL, useBookshelf } from './useBookshelf'
import { useShelfSwipe } from './useShelfSwipe'

interface BookshelfProps {
  books: Book[]
  renderFavoriteButton: (book: Book) => ReactNode
}

function getSpineStyle(thumbnailUrl: string | null) {
  if (!thumbnailUrl) return {}

  return { '--cover': `url(${JSON.stringify(thumbnailUrl)})` } as CSSProperties
}

export function Bookshelf({ books, renderFavoriteButton }: BookshelfProps) {
  const { language, messages } = useLanguage()
  const {
    shelfRef,
    currentIndex,
    isPlaying,
    isRotating,
    selectBook,
    togglePlaying,
    hoverHandlers,
    focusHandlers,
  } = useBookshelf(books.length)
  const { booksRef, settleBooks, swipeHandlers } = useShelfSwipe({
    count: books.length,
    currentIndex,
    onSwipe: selectBook,
  })
  const currentBook = books[currentIndex]
  const currentPrice = currentBook?.salePrice ?? currentBook?.price ?? null
  const purchaseText =
    currentPrice === null
      ? messages.book.purchase
      : messages.book.purchaseWithPrice(formatPrice(currentPrice, language))

  const handleSelect = (index: number) => {
    settleBooks()
    selectBook(index)
  }

  if (!currentBook) return null

  return (
    <section
      aria-label={messages.bookshelf.title}
      aria-roledescription={messages.bookshelf.role}
    >
      <div {...focusHandlers}>
        <div ref={shelfRef} className={styles.stage} {...swipeHandlers}>
          {books.length > 1 && (
            <div className={styles.controls}>
              <button
                type="button"
                className={`${styles.control} ${styles.previous}`}
                aria-label={messages.bookshelf.previous}
                onClick={() => handleSelect(currentIndex - 1)}
              >
                <ChevronLeftIcon />
              </button>
              <button
                type="button"
                className={`${styles.control} ${styles.next}`}
                aria-label={messages.bookshelf.next}
                onClick={() => handleSelect(currentIndex + 1)}
              >
                <ChevronRightIcon />
              </button>
            </div>
          )}
          <div ref={booksRef} className={styles.shelf} {...hoverHandlers}>
            {books.map((book, index) => {
              const offset = getShelfOffset(index, currentIndex, books.length)

              return (
                <button
                  key={book.id}
                  type="button"
                  tabIndex={-1}
                  aria-hidden="true"
                  className={styles.book}
                  style={{
                    ...getShelfPosition(offset),
                    ...getSpineStyle(book.thumbnailUrl),
                  }}
                  onClick={() => handleSelect(index)}
                >
                  <span className={styles.front}>
                    <BookCover
                      title={book.title}
                      url={book.coverUrl}
                      fallbackUrl={book.thumbnailUrl}
                      isPriority={index === 0}
                    />
                  </span>
                  <span className={styles.spine}>{book.title}</span>
                  <span className={styles.pages} />
                </button>
              )
            })}
          </div>
        </div>
        <div className={styles.info}>
          {books.length > 1 && (
            <button
              type="button"
              className={styles.rotation}
              aria-label={
                isPlaying ? messages.bookshelf.pause : messages.bookshelf.play
              }
              onClick={togglePlaying}
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 36 36"
                className={styles.ring}
              >
                <circle cx="18" cy="18" r="16.5" />
                {isRotating && (
                  <circle
                    key={currentIndex}
                    cx="18"
                    cy="18"
                    r="16.5"
                    pathLength="1"
                    className={styles.progress}
                    style={{ animationDuration: `${ROTATION_INTERVAL}ms` }}
                  />
                )}
              </svg>
              {isPlaying ? <PauseIcon size={14} /> : <PlayIcon size={14} />}
            </button>
          )}
          <div
            className={styles.captions}
            aria-live={isRotating ? 'off' : 'polite'}
          >
            {books.map((book, index) => {
              const offset = getShelfOffset(index, currentIndex, books.length)

              return (
                <div
                  key={book.id}
                  className={styles.caption}
                  aria-hidden={offset !== 0}
                  style={getShelfPosition(offset)}
                >
                  <strong className={styles.title}>{book.title}</strong>
                  <p className={styles.authors}>
                    {[...book.authors, book.publisher]
                      .filter(Boolean)
                      .join(', ') || EMPTY_TEXT}
                  </p>
                  <p className={styles.contents}>{book.contents}</p>
                </div>
              )
            })}
          </div>
        </div>
        <div className={styles.actions} {...hoverHandlers}>
          {currentBook.detailUrl && (
            <ButtonLink
              to={currentBook.detailUrl}
              target="_blank"
              rel="noreferrer"
              size="large"
              aria-label={messages.book.purchaseLabel(
                currentBook.title,
                purchaseText,
              )}
              className={styles.purchase}
            >
              {purchaseText}
            </ButtonLink>
          )}
          {renderFavoriteButton(currentBook)}
        </div>
      </div>
    </section>
  )
}
