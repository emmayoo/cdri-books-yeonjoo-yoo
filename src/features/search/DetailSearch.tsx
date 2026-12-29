import { useRef } from 'react'
import { SlidersIcon } from '@/components/icons'
import { useDismiss } from '@/hooks/useDismiss'
import { useLanguage } from '@/i18n/useLanguage'
import styles from './DetailSearch.module.css'
import { DetailSearchForm } from './DetailSearchForm'
import type { DetailSearchTerm, SearchTerm } from './searchTargets'

interface DetailSearchProps {
  term: SearchTerm
  isOpen: boolean
  onOpenChange: (isOpen: boolean) => void
  onSearch: (term: DetailSearchTerm) => void
}

export function DetailSearch({
  term,
  isOpen,
  onOpenChange,
  onSearch,
}: DetailSearchProps) {
  const { messages } = useLanguage()
  const containerRef = useRef<HTMLDivElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)

  const close = () => {
    toggleRef.current?.focus()
    onOpenChange(false)
  }

  useDismiss(containerRef, isOpen, (isEscape) => {
    if (isEscape) close()
    else onOpenChange(false)
  })

  const handleSearch = (nextTerm: DetailSearchTerm) => {
    close()
    onSearch(nextTerm)
  }

  return (
    <div ref={containerRef} className={styles.container}>
      <button
        ref={toggleRef}
        type="button"
        className={styles.toggle}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        onClick={() => onOpenChange(!isOpen)}
      >
        <span className={styles.label}>{messages.detailSearch.title}</span>
        <span className={styles.icon}>
          <SlidersIcon />
        </span>
      </button>
      {isOpen && (
        <dialog
          open
          className={styles.dialog}
          aria-label={messages.detailSearch.title}
        >
          <DetailSearchForm
            term={term}
            onSearch={handleSearch}
            onClose={close}
          />
        </dialog>
      )}
    </div>
  )
}
