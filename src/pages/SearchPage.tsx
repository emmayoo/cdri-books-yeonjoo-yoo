import { useRef, useState } from 'react'
import { useSearchParams } from 'react-router'
import { StateMessage } from '@/components/StateMessage'
import type { BookSearchCondition, BookSort } from '@/features/book/types'
import { FavoriteButton } from '@/features/favorites/FavoriteButton'
import { RecentQueryChips } from '@/features/search/RecentQueryChips'
import { SearchBar } from '@/features/search/SearchBar'
import { SearchResults } from '@/features/search/SearchResults'
import { SearchSort } from '@/features/search/SearchSort'
import { SearchStatus } from '@/features/search/SearchStatus'
import {
  findSearchTarget,
  type SearchTerm,
} from '@/features/search/searchTargets'
import { useRecentSearchStore } from '@/features/search/useRecentSearchStore'
import { useVisualViewportTop } from '@/hooks/useVisualViewportTop'
import { useLanguage } from '@/i18n/useLanguage'
import styles from './SearchPage.module.css'

export function SearchPage() {
  const { messages } = useLanguage()
  const [searchParams, setSearchParams] = useSearchParams()
  const [isDetailOpen, setIsDetailOpen] = useState(false)
  const searchBarRef = useRef<HTMLDivElement>(null)
  const saveSearch = useRecentSearchStore((state) => state.saveSearch)

  useVisualViewportTop(searchBarRef)

  const query = searchParams.get('query')?.trim() ?? ''
  const target = findSearchTarget(searchParams.get('target'))
  const condition: BookSearchCondition = {
    query,
    target,
    sort: searchParams.get('sort') === 'latest' ? 'latest' : 'accuracy',
  }

  const handleSearch = (term: SearchTerm) => {
    saveSearch(term)

    if (term.query === query && term.target === target) return

    const nextParams = new URLSearchParams(searchParams)

    nextParams.set('query', term.query)

    if (term.target) nextParams.set('target', term.target)
    else nextParams.delete('target')

    setSearchParams(nextParams)
  }

  const handleSortChange = (sort: BookSort) => {
    const nextParams = new URLSearchParams(searchParams)

    nextParams.set('sort', sort)
    setSearchParams(nextParams, { replace: true, preventScrollReset: true })
  }

  const handleReset = () => setSearchParams({})

  return (
    <>
      <title>{`${query ? messages.search.pageTitle(query) : messages.search.title} | CERTICOS BOOKS`}</title>
      <div className={styles.toolbar}>
        <h1 className={styles.title}>{messages.search.title}</h1>
        <div ref={searchBarRef} className={styles.searchBar}>
          <SearchBar
            term={{ query, target }}
            isDetailOpen={isDetailOpen}
            onDetailOpenChange={setIsDetailOpen}
            onSearch={handleSearch}
            onReset={handleReset}
          />
        </div>
        {query && (
          <div className={styles.sort}>
            <SearchSort condition={condition} onSortChange={handleSortChange} />
          </div>
        )}
      </div>
      <SearchStatus condition={condition} />
      {query ? (
        <SearchResults
          condition={condition}
          renderFavoriteButton={(book, size) => (
            <FavoriteButton book={book} size={size} />
          )}
          onDetailOpen={() => setIsDetailOpen(true)}
          onReset={handleReset}
        />
      ) : (
        <StateMessage
          kind="idle"
          title={messages.search.idleTitle}
          description={messages.search.idleDescription}
        >
          <RecentQueryChips
            onSelect={(recentQuery) => handleSearch({ query: recentQuery })}
          />
        </StateMessage>
      )}
    </>
  )
}
