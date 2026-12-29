import { useState } from 'react'
import { HeartFilledIcon, HeartIcon } from '@/components/icons'
import type { Book } from '@/features/book/types'
import { useLanguage } from '@/i18n/useLanguage'
import styles from './FavoriteButton.module.css'
import { hasBook, useFavoriteStore } from './useFavoriteStore'

interface FavoriteButtonProps {
  book: Book
  size?: 'small' | 'large'
}

export function FavoriteButton({ book, size = 'small' }: FavoriteButtonProps) {
  const { messages } = useLanguage()
  const [hasToggled, setHasToggled] = useState(false)
  const isFavorite = useFavoriteStore(({ books }) => hasBook(books, book.id))
  const toggleFavorite = useFavoriteStore((state) => state.toggleFavorite)
  const Icon = isFavorite ? HeartFilledIcon : HeartIcon

  const handleClick = () => {
    setHasToggled(true)
    toggleFavorite(book)
  }

  return (
    <button
      type="button"
      className={`${styles.button} ${styles[size]}`}
      aria-label={messages.favorites.toggle(book.title)}
      aria-pressed={isFavorite}
      onClick={handleClick}
    >
      <span
        key={String(isFavorite)}
        className={hasToggled ? styles.popping : undefined}
        onAnimationEnd={() => setHasToggled(false)}
      >
        <Icon size={size === 'large' ? 24 : 20} />
      </span>
    </button>
  )
}
