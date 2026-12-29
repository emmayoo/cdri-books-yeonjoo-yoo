import { useEffect, useRef, useState, type SubmitEvent } from 'react'
import { Button } from '@/components/Button'
import { Chip } from '@/components/Chip'
import { CloseIcon } from '@/components/icons'
import { Select } from '@/components/Select'
import { TextField } from '@/components/TextField'
import styles from './DetailSearchForm.module.css'
import { RecentSearchHeader } from './RecentSearchHeader'
import {
  findSearchTarget,
  SEARCH_TARGETS,
  type DetailSearchTerm,
  type SearchTarget,
  type SearchTerm,
} from './searchTargets'
import { useRecentSearchStore } from './useRecentSearchStore'

const DEFAULT_TARGET: SearchTarget = 'title'
const MAX_QUERY_LENGTH = 100

interface DetailSearchFormProps {
  term: SearchTerm
  onSearch: (term: DetailSearchTerm) => void
  onClose: () => void
}

export function DetailSearchForm({
  term,
  onSearch,
  onClose,
}: DetailSearchFormProps) {
  const [target, setTarget] = useState(term.target ?? DEFAULT_TARGET)
  const [value, setValue] = useState(term.target ? term.query : '')
  const inputRef = useRef<HTMLInputElement>(null)

  const recentDetails = useRecentSearchStore((state) => state.details)
  const removeDetail = useRecentSearchStore((state) => state.removeDetail)
  const clearDetails = useRecentSearchStore((state) => state.clearDetails)

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()

    const query = value.trim()

    if (query) onSearch({ query, target })
    else inputRef.current?.focus()
  }

  const handleReset = () => {
    setTarget(DEFAULT_TARGET)
    setValue('')
    inputRef.current?.focus()
  }

  const handleRemove = (detail: DetailSearchTerm) => {
    inputRef.current?.focus()
    removeDetail(detail)
  }

  const handleClear = () => {
    inputRef.current?.focus()
    clearDetails()
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.fields}>
        <Select
          label="검색 조건"
          value={target}
          options={SEARCH_TARGETS}
          onValueChange={setTarget}
        />
        <div className={styles.query}>
          <TextField
            ref={inputRef}
            label="상세검색어"
            placeholder="검색어 입력"
            value={value}
            onValueChange={setValue}
            maxLength={MAX_QUERY_LENGTH}
            enterKeyHint="search"
            autoComplete="off"
          />
        </div>
      </div>
      {recentDetails.length > 0 && (
        <div className={styles.recent}>
          <RecentSearchHeader title="최근 상세검색" onClear={handleClear} />
          <ul className={styles.chips}>
            {recentDetails.map((detail) => {
              const targetLabel = findSearchTarget(detail.target)?.label

              return (
                <li
                  key={`${detail.target} ${detail.query}`}
                  className={styles.chip}
                >
                  <Chip
                    removeLabel={`${targetLabel} ${detail.query} 기록 삭제`}
                    onClick={() => onSearch(detail)}
                    onRemove={() => handleRemove(detail)}
                  >
                    <strong className={styles.target}>{targetLabel}</strong>{' '}
                    {detail.query}
                  </Chip>
                </li>
              )
            })}
          </ul>
        </div>
      )}
      <div className={styles.actions}>
        <Button variant="control" onClick={handleReset}>
          초기화
        </Button>
        <Button type="submit" className={styles.submit}>
          검색하기
        </Button>
      </div>
      <button
        type="button"
        className={styles.close}
        aria-label="상세검색 닫기"
        onClick={onClose}
      >
        <CloseIcon size={20} />
      </button>
    </form>
  )
}
