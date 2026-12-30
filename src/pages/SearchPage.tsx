import { useQueryClient } from '@tanstack/react-query'
import { useRef } from 'react'
import { useSearchParams } from 'react-router'
import { StateMessage } from '@/components/StateMessage'
import { bookQueries } from '@/features/book/bookQueries'
import type { BookSearchCondition, BookSort } from '@/features/book/types'
import { FavoriteButton } from '@/features/favorites/FavoriteButton'
import { IdleShelf } from '@/features/search/IdleShelf'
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
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { useVisualViewportTop } from '@/hooks/useVisualViewportTop'
import { useLanguage } from '@/i18n/useLanguage'
import styles from './SearchPage.module.css'

const MOBILE_QUERY = '(width < 48rem)'

export function SearchPage() {
  const { messages } = useLanguage()
  const [searchParams, setSearchParams] = useSearchParams()
  const queryClient = useQueryClient()
  const searchBarRef = useRef<HTMLDivElement>(null)
  const isMobile = useMediaQuery(MOBILE_QUERY)
  const saveSearch = useRecentSearchStore((state) => state.saveSearch)

  useVisualViewportTop(searchBarRef)

  const query = searchParams.get('query')?.trim() ?? ''
  const target = findSearchTarget(searchParams.get('target'))
  const condition: BookSearchCondition = {
    query,
    target,
    sort: searchParams.get('sort') === 'latest' ? 'latest' : 'accuracy',
  }

  const retryFailedSearch = () =>
    queryClient.refetchQueries({
      queryKey: bookQueries.search(condition).queryKey,
      exact: true,
      predicate: ({ state }) => !state.data,
    })

  const handleSearch = (term: SearchTerm) => {
    saveSearch(term)

    if (term.query === query && term.target === target) {
      void retryFailedSearch()
      return
    }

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

  const sort = (
    <SearchSort condition={condition} onSortChange={handleSortChange} />
  )

  return (
    <>
      <title>{`${query ? messages.search.pageTitle(query) : messages.search.title} | CERTICOS BOOKS`}</title>
      <div className={styles.toolbar}>
        <h1 className="visually-hidden">{messages.search.title}</h1>
        <div ref={searchBarRef} className={styles.searchBar}>
          <SearchBar
            term={{ query, target }}
            onSearch={handleSearch}
            onReset={handleReset}
          />
        </div>
        {query && !isMobile && sort}
      </div>
      <SearchStatus condition={condition} />
      {query ? (
        <SearchResults
          condition={condition}
          renderFavoriteButton={(book, size) => (
            <FavoriteButton book={book} size={size} />
          )}
          sort={isMobile && sort}
        />
      ) : (
        <StateMessage
          kind="idle"
          title={messages.search.idleTitle}
          description={messages.search.idleDescription}
          art={<IdleShelf />}
        >
          <RecentQueryChips
            onSelect={(recentQuery) => handleSearch({ query: recentQuery })}
          />
        </StateMessage>
      )}
    </>
  )
}
