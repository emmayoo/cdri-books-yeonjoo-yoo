import { useState, type SubmitEvent } from 'react'
import { SearchIcon } from '@/components/icons'
import { TextField } from '@/components/TextField'
import styles from './SearchBar.module.css'

const MAX_QUERY_LENGTH = 100

interface SearchBarProps {
  query: string
  onSearch: (query: string) => void
}

export function SearchBar({ query, onSearch }: SearchBarProps) {
  const [value, setValue] = useState(query)
  const [previousQuery, setPreviousQuery] = useState(query)

  if (query !== previousQuery) {
    setPreviousQuery(query)
    setValue(query)
  }

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()

    const nextQuery = value.trim()

    if (nextQuery) onSearch(nextQuery)
  }

  return (
    <search>
      <form className={styles.form} onSubmit={handleSubmit}>
        <span className={styles.icon}>
          <SearchIcon />
        </span>
        <TextField
          label="도서 검색어"
          placeholder="검색어를 입력하세요"
          value={value}
          onValueChange={setValue}
          maxLength={MAX_QUERY_LENGTH}
          enterKeyHint="search"
          autoComplete="off"
        />
      </form>
    </search>
  )
}
