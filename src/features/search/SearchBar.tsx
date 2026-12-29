import { useState } from 'react'
import { DetailSearch } from './DetailSearch'
import styles from './SearchBar.module.css'
import { SearchInput } from './SearchInput'
import type { DetailSearchTerm, SearchTerm } from './searchTargets'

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
  const [detailSearchCount, setDetailSearchCount] = useState(0)

  const handleDetailSearch = (nextTerm: DetailSearchTerm) => {
    setDetailSearchCount((count) => count + 1)
    onSearch(nextTerm)
  }

  return (
    <search className={styles.bar}>
      {/* 같은 조건으로 다시 상세검색해도 입력하던 검색어를 비움 */}
      <SearchInput
        key={detailSearchCount}
        term={term}
        onSearch={onSearch}
        onReset={onReset}
      />
      <DetailSearch
        term={term}
        isOpen={isDetailOpen}
        onOpenChange={onDetailOpenChange}
        onSearch={handleDetailSearch}
      />
    </search>
  )
}
