import { ButtonLink } from '@/components/ButtonLink'
import { TotalCount } from '@/components/TotalCount'
import { FavoriteList } from '@/features/favorites/FavoriteList'
import { useFavoriteStore } from '@/features/favorites/useFavoriteStore'
import styles from './FavoritesPage.module.css'

export function FavoritesPage() {
  const books = useFavoriteStore((state) => state.books)

  return (
    <>
      <title>내가 찜한 책 | CERTICOS BOOKS</title>
      <div className={styles.heading}>
        <h1>내가 찜한 책</h1>
        <p>
          <TotalCount label="찜한 책" count={books.length} />
        </p>
      </div>
      <FavoriteList books={books} />
      {books.length === 0 && (
        <div className={styles.empty}>
          <p>찜한 책이 없습니다.</p>
          <p>마음에 드는 책의 하트를 누르면 여기에 모입니다.</p>
          <ButtonLink to="/" size="large" className={styles.searchLink}>
            책 찾으러 가기
          </ButtonLink>
        </div>
      )}
    </>
  )
}
