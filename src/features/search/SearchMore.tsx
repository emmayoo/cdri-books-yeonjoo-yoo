import { Button } from '@/components/Button'
import { InfiniteScrollTrigger } from '@/components/InfiniteScrollTrigger'
import { BookListSkeleton } from '@/features/book/BookListSkeleton'
import { useLanguage } from '@/i18n/useLanguage'
import { getSearchErrorReason, isRetryable } from './getSearchErrorReason'
import styles from './SearchMore.module.css'

interface SearchMoreProps {
  status: 'ready' | 'loading' | 'error' | 'complete' | 'limited' | 'none'
  error: Error | null
  onLoadMore: () => void
}

export function SearchMore({ status, error, onLoadMore }: SearchMoreProps) {
  const { messages } = useLanguage()
  const reason = error && getSearchErrorReason(error)

  switch (status) {
    case 'ready':
      return <InfiniteScrollTrigger onReach={onLoadMore} />
    case 'loading':
      return <BookListSkeleton />
    case 'error':
      return (
        <div role="alert" className={styles.error}>
          <p>
            <strong className={styles.title}>
              {messages.search.moreErrorTitle}
            </strong>{' '}
            {reason && messages.error.reasons[reason]}
          </p>
          {reason && isRetryable(reason) && (
            <Button onClick={onLoadMore}>{messages.search.retry}</Button>
          )}
        </div>
      )
    case 'complete':
      return <p className={styles.end}>{messages.search.complete}</p>
    case 'limited':
      return <p className={styles.end}>{messages.search.limited}</p>
    case 'none':
      return null
  }
}
