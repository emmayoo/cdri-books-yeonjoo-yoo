import { Toast } from '@/components/Toast'
import { useFavoriteStore } from './useFavoriteStore'

const MESSAGES = {
  added: '찜에 담았어요',
  removed: '찜에서 뺐어요',
}

export function FavoriteToast() {
  const lastChange = useFavoriteStore((state) => state.lastChange)
  const undoLastChange = useFavoriteStore((state) => state.undoLastChange)
  const clearLastChange = useFavoriteStore((state) => state.clearLastChange)

  return (
    <div aria-live="polite">
      {lastChange && (
        <Toast
          key={`${lastChange.type} ${lastChange.count} ${lastChange.book.id}`}
          title={
            lastChange.count > 1
              ? `책 ${lastChange.count}권`
              : lastChange.book.title
          }
          message={MESSAGES[lastChange.type]}
          imageUrl={lastChange.book.thumbnailUrl}
          actionLabel="실행 취소"
          onAction={undoLastChange}
          onClose={clearLastChange}
        />
      )}
    </div>
  )
}
