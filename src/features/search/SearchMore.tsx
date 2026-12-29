import { Button } from '@/components/Button'
import { InfiniteScrollTrigger } from '@/components/InfiniteScrollTrigger'
import { BookListSkeleton } from '@/features/book/BookListSkeleton'
import { getErrorMessage } from './errorMessages'
import styles from './SearchMore.module.css'

interface SearchMoreProps {
  status: 'ready' | 'loading' | 'error' | 'complete' | 'limited' | 'none'
  error: Error | null
  onLoadMore: () => void
}

export function SearchMore({ status, error, onLoadMore }: SearchMoreProps) {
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
              다음 책을 불러오지 못했어요.
            </strong>{' '}
            {error && getErrorMessage(error)}
          </p>
          <Button onClick={onLoadMore}>다시 시도</Button>
        </div>
      )
    case 'complete':
      return <p className={styles.end}>마지막 책까지 모두 봤어요</p>
    case 'limited':
      return (
        <p className={styles.end}>
          여기까지만 볼 수 있어요. 검색어를 더 자세히 입력해 보세요.
        </p>
      )
    case 'none':
      return null
  }
}
