import { Toast } from '@/components/Toast'
import { useLanguage } from '@/i18n/useLanguage'
import { useFavoriteStore } from './useFavoriteStore'

export function FavoriteToast() {
  const { messages } = useLanguage()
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
              ? messages.favorites.bookCount(lastChange.count)
              : lastChange.book.title
          }
          message={messages.favorites[lastChange.type]}
          imageUrl={lastChange.book.thumbnailUrl}
          actionLabel={messages.common.undo}
          onAction={undoLastChange}
          onClose={clearLastChange}
        />
      )}
    </div>
  )
}
