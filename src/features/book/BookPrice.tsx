import { formatPrice } from '@/utils/formatPrice'
import styles from './BookPrice.module.css'
import type { Book } from './types'

interface BookPriceProps {
  book: Book
  isDetailed: boolean
}

export function BookPrice({ book, isDetailed }: BookPriceProps) {
  const { price, salePrice } = book

  return (
    <dl className={styles.prices}>
      {isDetailed && salePrice !== null && (
        <div className={styles.row}>
          <dt className={styles.label}>원가</dt>
          <dd className={styles.original}>
            <s>{formatPrice(price)}</s>
          </dd>
        </div>
      )}
      <div className={styles.row}>
        <dt className={isDetailed ? styles.label : 'visually-hidden'}>
          {salePrice === null ? '원가' : '할인가'}
        </dt>
        <dd className={styles.price}>{formatPrice(salePrice ?? price)}</dd>
      </div>
    </dl>
  )
}
