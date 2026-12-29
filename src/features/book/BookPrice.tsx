import { useLanguage } from '@/i18n/useLanguage'
import { formatPrice } from '@/utils/formatPrice'
import styles from './BookPrice.module.css'

interface BookPriceProps {
  price: number
  salePrice: number | null
}

export function BookPrice({ price, salePrice }: BookPriceProps) {
  const { language, messages } = useLanguage()

  if (salePrice === null) {
    return <p className={styles.price}>{formatPrice(price, language)}</p>
  }

  return (
    <dl className={styles.prices}>
      <div className={styles.row}>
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
