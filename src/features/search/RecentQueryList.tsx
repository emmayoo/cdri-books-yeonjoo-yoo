import { CloseIcon } from '@/components/icons'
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
  return (
    <section className={styles.recent} aria-label="최근 검색어">
      <RecentSearchHeader title="최근 검색어" onClear={onClear} />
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
              aria-label={`${query} 검색 기록 삭제`}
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
