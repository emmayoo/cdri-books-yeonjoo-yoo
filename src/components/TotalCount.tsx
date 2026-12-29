import { formatCount } from '@/utils/formatCount'
import styles from './TotalCount.module.css'

interface TotalCountProps {
  label: string
  count: number
}

export function TotalCount({ label, count }: TotalCountProps) {
  return (
    <span className={styles.total}>
      {label}
      <span className={styles.count}>
        총 <span className={styles.number}>{formatCount(count)}</span>건
      </span>
    </span>
  )
}
