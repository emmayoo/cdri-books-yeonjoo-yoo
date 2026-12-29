import { ButtonLink } from '@/components/ButtonLink'
import styles from './FavoritesPage.module.css'

export function FavoritesPage() {
  return (
    <>
      <title>내가 찜한 책 | CERTICOS BOOKS</title>
      <h1 className={styles.title}>내가 찜한 책</h1>
      <div className={styles.empty}>
        <p>찜한 책이 없습니다.</p>
        <p>마음에 드는 책의 하트를 누르면 여기에 모입니다.</p>
        <ButtonLink to="/" size="large" className={styles.searchLink}>
          책 찾으러 가기
        </ButtonLink>
      </div>
    </>
  )
}
