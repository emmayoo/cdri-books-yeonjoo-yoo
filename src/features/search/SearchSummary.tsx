import { TotalCount } from '@/components/TotalCount'
import { useLanguage } from '@/i18n/useLanguage'
import styles from './SearchSummary.module.css'

interface SearchSummaryProps {
  totalCount: number
}

export function SearchSummary({ totalCount }: SearchSummaryProps) {
  const { messages } = useLanguage()

  return (
    <h2 className={styles.summary}>
      <TotalCount label={messages.search.summary} count={totalCount} />
    </h2>
  )
}
