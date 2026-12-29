import { DetailSearch } from './DetailSearch'
import styles from './SearchBar.module.css'
import { SearchInput } from './SearchInput'
import type { SearchTerm } from './searchTargets'

interface SearchBarProps {
  term: SearchTerm
  isDetailOpen: boolean
  onDetailOpenChange: (isOpen: boolean) => void
  onSearch: (term: SearchTerm) => void
  onReset: () => void
}

export function SearchBar({
  term,
  isDetailOpen,
  onDetailOpenChange,
  onSearch,
  onReset,
}: SearchBarProps) {
  return (
    <search className={styles.bar}>
      <SearchInput term={term} onSearch={onSearch} onReset={onReset} />
      <DetailSearch
        term={term}
        isOpen={isDetailOpen}
        onOpenChange={onDetailOpenChange}
        onSearch={onSearch}
      />
    </search>
  )
}
