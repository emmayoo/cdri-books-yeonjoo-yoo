import type { ReactNode } from 'react'
import { formatCount } from '@/utils/formatCount'
import styles from './SearchSummary.module.css'

interface SearchSummaryProps {
  totalCount: number
  children?: ReactNode
}

export function SearchSummary({ totalCount, children }: SearchSummaryProps) {
  return (
    <div className={styles.summary}>
      <h2 className={styles.title}>
        도서 검색 결과
        <span className={styles.count}>
          총 <span className={styles.number}>{formatCount(totalCount)}</span>건
        </span>
      </h2>
      {children}
    </div>
  )
}
