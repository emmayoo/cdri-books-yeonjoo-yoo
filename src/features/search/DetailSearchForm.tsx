import { useEffect, useId, useRef, useState, type SubmitEvent } from 'react'
import { Button } from '@/components/Button'
import { Chip } from '@/components/Chip'
import { CloseIcon } from '@/components/icons'
import { Select } from '@/components/Select'
import { TextField } from '@/components/TextField'
import { useLanguage } from '@/i18n/useLanguage'
import styles from './DetailSearchForm.module.css'
import { RecentSearchHeader } from './RecentSearchHeader'
import {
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
  const { messages } = useLanguage()
  const [target, setTarget] = useState(term.target ?? DEFAULT_TARGET)
  const [value, setValue] = useState(term.target ? term.query : '')
  const [hasError, setHasError] = useState(false)
  const errorId = useId()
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

    if (query) {
      onSearch({ query, target })
      return
    }

    setHasError(true)
    inputRef.current?.focus()
  }

  const handleValueChange = (nextValue: string) => {
    setValue(nextValue)
    setHasError(false)
  }

  const handleReset = () => {
    setTarget(DEFAULT_TARGET)
    handleValueChange('')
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
          label={messages.detailSearch.target}
          value={target}
          options={SEARCH_TARGETS.map((searchTarget) => ({
            value: searchTarget,
            label: messages.detailSearch.targets[searchTarget],
          }))}
          onValueChange={setTarget}
        />
        <div className={`${styles.query} ${hasError ? styles.invalid : ''}`}>
          <TextField
            ref={inputRef}
            label={messages.detailSearch.inputLabel}
            placeholder={messages.detailSearch.placeholder}
            value={value}
            onValueChange={handleValueChange}
            maxLength={MAX_QUERY_LENGTH}
            enterKeyHint="search"
            autoComplete="off"
            aria-invalid={hasError}
            aria-describedby={hasError ? errorId : undefined}
          />
        </div>
      </div>
      {hasError && (
        <p id={errorId} role="alert" className={styles.error}>
          {messages.detailSearch.required}
        </p>
      )}
      {recentDetails.length > 0 && (
        <div className={styles.recent}>
          <RecentSearchHeader
            title={messages.recentSearch.details}
            onClear={handleClear}
          />
          <ul className={styles.chips}>
            {recentDetails.map((detail) => {
              const targetLabel = messages.detailSearch.targets[detail.target]

              return (
                <li
                  key={`${detail.target} ${detail.query}`}
                  className={styles.chip}
                >
                  <Chip
                    variant="surface"
                    removeLabel={messages.recentSearch.remove(
                      `${targetLabel} ${detail.query}`,
                    )}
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
        <Button variant="outline" onClick={handleReset}>
          {messages.detailSearch.reset}
        </Button>
        <Button type="submit" className={styles.submit}>
          {messages.detailSearch.submit}
        </Button>
      </div>
      <button
        type="button"
        className={styles.close}
        aria-label={messages.detailSearch.close}
        onClick={onClose}
      >
        <CloseIcon size={20} />
      </button>
    </form>
  )
}
