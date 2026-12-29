import { Chip } from '@/components/Chip'
import styles from './RecentQueryChips.module.css'
import { useRecentSearchStore } from './useRecentSearchStore'

interface RecentQueryChipsProps {
  onSelect: (query: string) => void
}

export function RecentQueryChips({ onSelect }: RecentQueryChipsProps) {
  const queries = useRecentSearchStore((state) => state.queries)

  if (queries.length === 0) return null

  return (
    <ul className={styles.chips} aria-label="최근 검색어">
      {queries.map((query) => (
        <li key={query} className={styles.item}>
          <Chip variant="surface" onClick={() => onSelect(query)}>
            {query}
          </Chip>
        </li>
      ))}
    </ul>
  )
}
