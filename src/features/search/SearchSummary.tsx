import { formatCount } from '@/utils/formatCount'
import styles from './SearchSummary.module.css'

interface SearchSummaryProps {
  totalCount: number
}

export function SearchSummary({ totalCount }: SearchSummaryProps) {
  return (
    <h2 className={styles.summary}>
      도서 검색 결과
      <span className={styles.count}>
        총 <span className={styles.number}>{formatCount(totalCount)}</span>건
      </span>
    </h2>
  )
}
