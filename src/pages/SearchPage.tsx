import { useSearchParams } from 'react-router'
import { StateMessage } from '@/components/StateMessage'
import { SearchBar } from '@/features/search/SearchBar'
import { SearchResults } from '@/features/search/SearchResults'
import { SearchStatus } from '@/features/search/SearchStatus'
import styles from './SearchPage.module.css'

export function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const query = searchParams.get('query')?.trim() ?? ''

  const handleSearch = (nextQuery: string) => {
    if (nextQuery !== query) setSearchParams({ query: nextQuery })
  }

  return (
    <>
      <title>{`${query ? `${query} 검색 결과` : '도서 검색'} | CERTICOS BOOKS`}</title>
      <h1 className={styles.title}>도서 검색</h1>
      <div className={styles.searchBar}>
        <SearchBar query={query} onSearch={handleSearch} />
      </div>
      <SearchStatus query={query} />
      {query ? (
        <SearchResults query={query} onReset={() => setSearchParams({})} />
      ) : (
        <StateMessage
          kind="idle"
          title="어떤 책을 찾으세요?"
          description="제목, 저자, 출판사로 검색할 수 있어요."
        />
      )}
    </>
  )
}
