import { ButtonLink } from '@/components/ButtonLink'
import { TotalCount } from '@/components/TotalCount'
import { FavoriteList } from '@/features/favorites/FavoriteList'
import { useFavoriteStore } from '@/features/favorites/useFavoriteStore'
import { useLanguage } from '@/i18n/useLanguage'
import styles from './FavoritesPage.module.css'

export function FavoritesPage() {
  const { messages } = useLanguage()
  const books = useFavoriteStore((state) => state.books)

  return (
    <>
      <title>{`${messages.favorites.title} | CERTICOS BOOKS`}</title>
      <div className={styles.heading}>
        <h1>{messages.favorites.title}</h1>
        <p>
          <TotalCount label={messages.favorites.summary} count={books.length} />
        </p>
      </div>
      <FavoriteList books={books} />
      {books.length === 0 && (
        <div className={styles.empty}>
          <p>{messages.favorites.emptyTitle}</p>
          <p>{messages.favorites.emptyDescription}</p>
          <ButtonLink to="/" size="large" className={styles.searchLink}>
            {messages.favorites.findBooks}
          </ButtonLink>
        </div>
      )}
    </>
  )
}
