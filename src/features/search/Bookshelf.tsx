import {
  Fragment,
  useRef,
  type CSSProperties,
  type ReactNode,
  type TouchEvent,
} from 'react'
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
import { formatPrice } from '@/utils/formatPrice'
import styles from './Bookshelf.module.css'
import { getShelfOffset, getShelfPosition } from './getShelfPosition'
import { ROTATION_INTERVAL, useBookshelf } from './useBookshelf'

const SWIPE_DISTANCE = 40

interface BookshelfProps {
  books: Book[]
  renderFavoriteButton: (book: Book) => ReactNode
}

function getCoverStyle(coverUrl: string | null) {
  if (!coverUrl) return {}

  return { '--cover': `url(${JSON.stringify(coverUrl)})` } as CSSProperties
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
    holdRotation,
    releaseRotation,
  } = useBookshelf(books.length)
  const touchStartX = useRef(0)
  const currentBook = books[currentIndex]

  const handleTouchStart = (event: TouchEvent) => {
    touchStartX.current = event.changedTouches[0]?.clientX ?? 0
  }

  const handleTouchEnd = (event: TouchEvent) => {
    const endX = event.changedTouches[0]?.clientX ?? 0
    const distance = endX - touchStartX.current

    if (books.length < 2 || Math.abs(distance) < SWIPE_DISTANCE) return

    selectBook(distance > 0 ? currentIndex - 1 : currentIndex + 1)
  }

  if (!currentBook) return null

  return (
    <section
      aria-label={messages.bookshelf.title}
      aria-roledescription={messages.bookshelf.role}
    >
      <div
        onPointerEnter={holdRotation}
        onPointerLeave={releaseRotation}
        onFocus={holdRotation}
        onBlur={releaseRotation}
      >
        <div
          ref={shelfRef}
          className={styles.stage}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {books.length > 1 && (
            <div className={styles.controls}>
              <button
                type="button"
                className={`${styles.control} ${styles.previous}`}
                aria-label={messages.bookshelf.previous}
                onClick={() => selectBook(currentIndex - 1)}
              >
                <ChevronLeftIcon />
              </button>
              <button
                type="button"
                className={`${styles.control} ${styles.next}`}
                aria-label={messages.bookshelf.next}
                onClick={() => selectBook(currentIndex + 1)}
              >
                <ChevronRightIcon />
              </button>
            </div>
          )}
          <div className={styles.shelf}>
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
                    ...getCoverStyle(book.coverUrl),
                  }}
                  onClick={() => selectBook(index)}
                >
                  <span className={styles.front}>
                    <BookCover
                      title={book.title}
                      url={book.coverUrl}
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
                    {book.authors.join(', ') || book.publisher}
                  </p>
                  <p className={styles.contents}>{book.contents}</p>
                  <p className={styles.price}>
                    {formatPrice(book.salePrice ?? book.price, language)}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
        <div className={styles.actions}>
          {currentBook.detailUrl && (
            <ButtonLink
              to={currentBook.detailUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={messages.book.purchaseLabel(currentBook.title)}
              className={styles.purchase}
            >
              {messages.book.purchase}
            </ButtonLink>
          )}
          <Fragment key={currentBook.id}>
            {renderFavoriteButton(currentBook)}
          </Fragment>
        </div>
      </div>
    </section>
  )
}
