import { ButtonLink } from '@/components/ButtonLink'
import { formatPrice } from '@/utils/formatPrice'
import { formatYearMonth } from '@/utils/formatYearMonth'
import { BookCover } from './BookCover'
import styles from './BookListItem.module.css'
import type { Book } from './types'

interface BookListItemProps {
  book: Book
}

export function BookListItem({ book }: BookListItemProps) {
  const metaItems = [
    book.authors.join(', '),
    book.publisher,
    book.publishedDate && formatYearMonth(book.publishedDate),
  ].filter(Boolean)

  return (
    <li className={styles.item}>
      <div className={styles.cover}>
        <BookCover title={book.title} url={book.thumbnailUrl} />
      </div>
      <div className={styles.info}>
        <h3 className={styles.title}>{book.title}</h3>
        <ul className={styles.meta}>
          {metaItems.map((metaItem) => (
            <li key={metaItem}>{metaItem}</li>
          ))}
        </ul>
        <p className={styles.contents}>{book.contents}</p>
      </div>
      <div className={styles.side}>
        <p className={styles.price}>
          {formatPrice(book.salePrice ?? book.price)}
        </p>
        <ButtonLink
          to={book.detailUrl}
          target="_blank"
          rel="noreferrer"
          aria-label={`${book.title} 구매하기 (새 창)`}
          className={styles.purchase}
        >
          구매하기
        </ButtonLink>
      </div>
    </li>
  )
}
