import {
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type SubmitEvent,
} from 'react'
import { Chip } from '@/components/Chip'
import { SearchIcon } from '@/components/icons'
import { TextField } from '@/components/TextField'
import { useDismiss } from '@/hooks/useDismiss'
import { useLanguage } from '@/i18n/useLanguage'
import { RecentQueryList } from './RecentQueryList'
import styles from './SearchInput.module.css'
import type { SearchTerm } from './searchTargets'
import { SuggestionList } from './SuggestionList'
import { useRecentSearchStore } from './useRecentSearchStore'
import { useSuggestions } from './useSuggestions'

const MAX_QUERY_LENGTH = 100

interface SearchInputProps {
  term: SearchTerm
  onSearch: (term: SearchTerm) => void
  onReset: () => void
}

export function SearchInput({ term, onSearch, onReset }: SearchInputProps) {
  const { messages } = useLanguage()
  const targetLabel = term.target && messages.detailSearch.targets[term.target]
  const appliedQuery = targetLabel ? '' : term.query
  const termKey = `${term.target} ${term.query}`

  const [value, setValue] = useState(appliedQuery)
  const [previousTermKey, setPreviousTermKey] = useState(termKey)
  const [isOpen, setIsOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(-1)
  const containerRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const listboxId = useId()

  const recentQueries = useRecentSearchStore((state) => state.queries)
  const removeQuery = useRecentSearchStore((state) => state.removeQuery)
  const clearQueries = useRecentSearchStore((state) => state.clearQueries)

  const query = value.trim()
  const suggestions = useSuggestions(query, isOpen && query !== appliedQuery)
  const hasRecentQueries = isOpen && !query && recentQueries.length > 0
  const hasSuggestions = suggestions.length > 0
  const activeBook = suggestions[activeIndex]
  const activeId = activeBook && `${listboxId}-${activeBook.id}`

  if (termKey !== previousTermKey) {
    setPreviousTermKey(termKey)
    setValue(appliedQuery)
  }

  const open = () => setIsOpen(true)

  const close = () => {
    setIsOpen(false)
    setActiveIndex(-1)
  }

  useDismiss(containerRef, isOpen, close)

  const finishInput = () => {
    if (window.matchMedia('(pointer: coarse)').matches) inputRef.current?.blur()
    else inputRef.current?.focus()

    close()
  }

  const search = (nextQuery: string) => {
    setValue(nextQuery)
    finishInput()
    onSearch({ query: nextQuery.slice(0, MAX_QUERY_LENGTH) })
  }

  const handleValueChange = (nextValue: string) => {
    setValue(nextValue)
    setActiveIndex(-1)
    open()
  }

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()

    const nextQuery = activeBook?.title ?? query

    if (nextQuery) {
      search(nextQuery)
    } else if (appliedQuery) {
      finishInput()
      onReset()
    }
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.nativeEvent.isComposing) return
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return

    open()

    if (!hasSuggestions) return

    const step = event.key === 'ArrowDown' ? 1 : -1
    const lastIndex = suggestions.length - 1
    const nextIndex = activeIndex + step

    event.preventDefault()

    if (nextIndex > lastIndex) setActiveIndex(-1)
    else setActiveIndex(nextIndex < -1 ? lastIndex : nextIndex)
  }

  const handleRemove = (recentQuery: string) => {
    inputRef.current?.focus()
    removeQuery(recentQuery)
  }

  const handleClear = () => {
    inputRef.current?.focus()
    clearQueries()
  }

  const handleReset = () => {
    inputRef.current?.focus()
    onReset()
  }

  return (
    <div ref={containerRef} className={styles.container}>
      <form className={styles.form} onSubmit={handleSubmit}>
        <span className={styles.icon}>
          <SearchIcon />
        </span>
        {targetLabel && (
          <span className={styles.badge}>
            <Chip
              variant="tint"
              removeLabel={messages.detailSearch.removeCondition(
                `${targetLabel} ${term.query}`,
              )}
              onRemove={handleReset}
            >
              {targetLabel}: {term.query}
            </Chip>
          </span>
        )}
        <TextField
          ref={inputRef}
          role="combobox"
          label={messages.search.inputLabel}
          placeholder={targetLabel ? '' : messages.search.placeholder}
          value={value}
          maxLength={MAX_QUERY_LENGTH}
          enterKeyHint="search"
          autoComplete="off"
          aria-autocomplete="list"
          aria-expanded={hasSuggestions}
          aria-controls={hasSuggestions ? listboxId : undefined}
          aria-activedescendant={activeId}
          onValueChange={handleValueChange}
          onFocus={open}
          onClick={open}
          onKeyDown={handleKeyDown}
        />
      </form>
      {(hasRecentQueries || hasSuggestions) && (
        <div className={styles.panel}>
          {hasSuggestions ? (
            <SuggestionList
              id={listboxId}
              query={query}
              suggestions={suggestions}
              activeId={activeId}
              onSelect={search}
            />
          ) : (
            <RecentQueryList
              queries={recentQueries}
              onSelect={search}
              onRemove={handleRemove}
              onClear={handleClear}
            />
          )}
        </div>
      )}
    </div>
  )
}
