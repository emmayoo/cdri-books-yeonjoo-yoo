import type { ReactNode } from 'react'
import { TotalCount } from '@/components/TotalCount'
import { useLanguage } from '@/i18n/useLanguage'
import styles from './SearchSummary.module.css'

interface SearchSummaryProps {
  totalCount: number
  sort: ReactNode
}

export function SearchSummary({ totalCount, sort }: SearchSummaryProps) {
  const { messages } = useLanguage()

  return (
    <div className={styles.summary}>
      <h2>
        <TotalCount label={messages.search.summary} count={totalCount} />
      </h2>
      {sort}
    </div>
  )
}
