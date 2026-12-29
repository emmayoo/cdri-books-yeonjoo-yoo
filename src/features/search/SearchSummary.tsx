import { TotalCount } from '@/components/TotalCount'
import styles from './SearchSummary.module.css'

interface SearchSummaryProps {
  totalCount: number
}

export function SearchSummary({ totalCount }: SearchSummaryProps) {
  return (
    <h2 className={styles.summary}>
      <TotalCount label="도서 검색 결과" count={totalCount} />
    </h2>
  )
}
