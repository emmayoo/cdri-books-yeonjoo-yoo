import { formatPrice } from '@/utils/formatPrice'
import styles from './BookPrice.module.css'

interface BookPriceProps {
  price: number
  salePrice: number | null
}

export function BookPrice({ price, salePrice }: BookPriceProps) {
  if (salePrice === null) {
    return <p className={styles.price}>{formatPrice(price)}</p>
  }

  return (
    <dl className={styles.prices}>
      <div className={styles.row}>
        <dt className={styles.label}>원가</dt>
        <dd className={styles.original}>
          <s>{formatPrice(price)}</s>
        </dd>
      </div>
      <div className={styles.row}>
        <dt className={styles.label}>할인가</dt>
        <dd className={styles.price}>{formatPrice(salePrice)}</dd>
      </div>
    </dl>
  )
}
