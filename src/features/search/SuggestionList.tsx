import { BookCover } from '@/features/book/BookCover'
import type { Book } from '@/features/book/types'
import { useLanguage } from '@/i18n/useLanguage'
import styles from './SuggestionList.module.css'

interface SuggestionListProps {
  id: string
  query: string
  suggestions: Book[]
  activeId: string | undefined
  onSelect: (title: string) => void
}

function highlightQuery(title: string, query: string) {
  const start = title.toLowerCase().indexOf(query.toLowerCase())

  if (start < 0) return title

  const end = start + query.length

  return (
    <>
      {title.slice(0, start)}
      <mark className={styles.match}>{title.slice(start, end)}</mark>
      {title.slice(end)}
    </>
  )
}

export function SuggestionList({
  id,
  query,
  suggestions,
  activeId,
  onSelect,
}: SuggestionListProps) {
  const { messages } = useLanguage()

  return (
    <div id={id} role="listbox" aria-label={messages.search.suggestions}>
      {suggestions.map((book) => (
        <button
          key={book.id}
          id={`${id}-${book.id}`}
          type="button"
          role="option"
          tabIndex={-1}
          aria-selected={activeId === `${id}-${book.id}`}
          className={styles.option}
          onClick={() => onSelect(book.title)}
        >
          <span className={styles.cover} aria-hidden="true">
            <BookCover title="" url={book.thumbnailUrl} isPriority />
          </span>
          <span className={styles.text}>
            <span className={styles.title}>
              {highlightQuery(book.title, query)}
            </span>
            <span className={styles.author}>{book.authors.join(', ')}</span>
          </span>
        </button>
      ))}
    </div>
  )
}
