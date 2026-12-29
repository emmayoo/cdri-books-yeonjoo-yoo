import { useLanguage } from '@/i18n/useLanguage'
import { formatPrice } from '@/utils/formatPrice'
import styles from './BookPrice.module.css'

interface BookPriceProps {
  price: number | null
  salePrice: number | null
  isDetailed: boolean
}

export function BookPrice({ price, salePrice, isDetailed }: BookPriceProps) {
  const { language, messages } = useLanguage()

  if (salePrice === null || !isDetailed) {
    return (
      <p className={styles.price}>
        {formatPrice(salePrice ?? price, language)}
      </p>
    )
  }

  return (
    <dl className={styles.prices}>
      <div className={`${styles.row} ${styles.originalRow}`}>
        <dt className={styles.label}>{messages.book.originalPrice}</dt>
        <dd className={styles.original}>
          <s>{formatPrice(price, language)}</s>
        </dd>
      </div>
      <div className={styles.row}>
        <dt className={styles.label}>{messages.book.salePrice}</dt>
        <dd className={styles.price}>{formatPrice(salePrice, language)}</dd>
      </div>
    </dl>
  )
}
