import { useLanguage } from '@/i18n/useLanguage'
import styles from './RecentSearchHeader.module.css'

interface RecentSearchHeaderProps {
  title: string
  onClear: () => void
}

export function RecentSearchHeader({
  title,
  onClear,
}: RecentSearchHeaderProps) {
  const { messages } = useLanguage()

  return (
    <div className={styles.header}>
      <p className={styles.title}>{title}</p>
      <button
        type="button"
        className={styles.clear}
        aria-label={messages.recentSearch.clearLabel(title)}
        onClick={onClear}
      >
        {messages.recentSearch.clear}
      </button>
    </div>
  )
}
