import { CloseIcon } from '@/components/icons'
import { useLanguage } from '@/i18n/useLanguage'
import { RecentSearchHeader } from './RecentSearchHeader'
import styles from './RecentQueryList.module.css'

interface RecentQueryListProps {
  queries: string[]
  onSelect: (query: string) => void
  onRemove: (query: string) => void
  onClear: () => void
}

export function RecentQueryList({
  queries,
  onSelect,
  onRemove,
  onClear,
}: RecentQueryListProps) {
  const { messages } = useLanguage()

  return (
    <section
      className={styles.recent}
      aria-label={messages.recentSearch.queries}
    >
      <RecentSearchHeader
        title={messages.recentSearch.queries}
        onClear={onClear}
      />
      <ul>
        {queries.map((query) => (
          <li key={query} className={styles.item}>
            <button
              type="button"
              className={styles.query}
              onClick={() => onSelect(query)}
            >
              {query}
            </button>
            <button
              type="button"
              className={styles.remove}
              aria-label={messages.recentSearch.remove(query)}
              onClick={() => onRemove(query)}
            >
              <CloseIcon size={18} />
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}
