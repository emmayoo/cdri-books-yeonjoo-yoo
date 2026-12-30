import { useId, useState, type AnimationEvent, type ReactNode } from 'react'
import { Button } from '@/components/Button'
import { ButtonLink } from '@/components/ButtonLink'
import { ChevronDownIcon } from '@/components/icons'
import { useLanguage } from '@/i18n/useLanguage'
import { EMPTY_TEXT } from '@/utils/emptyText'
import { formatYearMonth } from '@/utils/formatYearMonth'
import { BookCover } from './BookCover'
import styles from './BookListItem.module.css'
import { BookPrice } from './BookPrice'
import type { Book } from './types'
import { useExpandedBookStore } from './useExpandedBookStore'

interface BookListItemProps {
  listId: 'search' | 'favorites'
  book: Book
  favoriteButton: ReactNode
  isLeaving?: boolean
  onLeave?: (item: HTMLLIElement) => void
}

export function BookListItem({
  listId,
  book,
  favoriteButton,
  isLeaving = false,
  onLeave,
}: BookListItemProps) {
  const { language, messages } = useLanguage()
  const expandedId = `${listId}-${book.id}`
  const isExpanded = useExpandedBookStore(({ bookIds }) =>
    bookIds.includes(expandedId),
  )
  const toggleBook = useExpandedBookStore((state) => state.toggleBook)
  const detailId = useId()
  const [hasToggled, setHasToggled] = useState(false)

  const handleAnimationEnd = (event: AnimationEvent<HTMLLIElement>) => {
    if (event.target !== event.currentTarget) return

    setHasToggled(false)
    if (isLeaving) onLeave?.(event.currentTarget)
  }

  const handleToggle = () => {
    setHasToggled(true)
    toggleBook(expandedId)
  }

  const getClassName = () => {
    const classNames = [styles.item]

    if (isExpanded) classNames.push(styles.expanded)
    if (isLeaving) classNames.push(styles.leaving)
    else if (hasToggled && isExpanded) classNames.push(styles.expanding)

    return classNames.join(' ')
  }

  return (
    <li className={getClassName()} onAnimationEnd={handleAnimationEnd}>
      <div className={styles.media}>
        <div className={styles.cover}>
          <BookCover
            title={book.title}
            url={isExpanded ? book.coverUrl : book.thumbnailUrl}
            fallbackUrl={book.thumbnailUrl}
          />
        </div>
        <div className={styles.favorite}>{favoriteButton}</div>
      </div>
      <div className={styles.info}>
        <h3 className={styles.title}>{book.title}</h3>
        <ul className={styles.meta}>
          <li>{book.authors.join(', ') || EMPTY_TEXT}</li>
          <li>{book.publisher || EMPTY_TEXT}</li>
          <li>{formatYearMonth(book.publishedDate, language)}</li>
        </ul>
        <div id={detailId} hidden={!isExpanded} className={styles.detail}>
          <h4 className={styles.detailTitle}>{messages.book.introduction}</h4>
          <p>{book.contents || messages.book.noIntroduction}</p>
        </div>
      </div>
      <div className={styles.side}>
        <div className={styles.price}>
          <BookPrice
            price={book.price}
            salePrice={book.salePrice}
            isDetailed={isExpanded}
          />
        </div>
        <div className={styles.actions}>
          {book.detailUrl && (
            <ButtonLink
              to={book.detailUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={messages.book.purchaseLabel(
                book.title,
                messages.book.purchase,
              )}
              className={styles.purchase}
            >
              {messages.book.purchase}
            </ButtonLink>
          )}
          <Button
            variant="outline"
            aria-label={messages.book.detailLabel(book.title)}
            aria-expanded={isExpanded}
            aria-controls={detailId}
            className={styles.toggle}
            onClick={handleToggle}
          >
            {messages.book.detail}
            <ChevronDownIcon size={18} />
          </Button>
        </div>
      </div>
    </li>
  )
}
