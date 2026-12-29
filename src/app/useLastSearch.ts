import { useState } from 'react'
import { useLocation } from 'react-router'
import { getScrollKey } from './getScrollKey'

const SEARCH_PATH = '/'

export function useLastSearch() {
  const location = useLocation()
  const [lastSearch, setLastSearch] = useState({ search: '', scrollKey: '' })
  const isSearchPage = location.pathname === SEARCH_PATH
  const scrollKey = getScrollKey(location)

  if (isSearchPage && scrollKey !== lastSearch.scrollKey) {
    setLastSearch({ search: location.search, scrollKey })
  }

  return {
    to: {
      pathname: SEARCH_PATH,
      search: isSearchPage ? '' : lastSearch.search,
    },
    state: isSearchPage ? null : { scrollKey: lastSearch.scrollKey },
  }
}
