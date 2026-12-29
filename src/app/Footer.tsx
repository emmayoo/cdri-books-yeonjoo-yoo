import { Link } from 'react-router'
import styles from './Footer.module.css'
import { NAV_ITEMS } from './navigation'
import { useLastSearch } from './useLastSearch'

const REPOSITORY_URL = 'https://github.com/emmayoo/cdri-books-yeonjoo-yoo'

export function Footer() {
  const lastSearch = useLastSearch()

  return (
    <footer className={styles.footer}>
      <div>
        <p className={styles.logo}>CERTICOS BOOKS</p>
        <p className={styles.description}>
          책 정보는 카카오 책 검색 API에서 제공합니다.
        </p>
      </div>
      <nav aria-label="하단 메뉴" className={styles.nav}>
        {NAV_ITEMS.map(({ to, label }) => (
          <Link
            key={to}
            {...(to === '/' ? lastSearch : { to })}
            className={styles.link}
          >
            {label}
          </Link>
        ))}
        <a
          href={REPOSITORY_URL}
          target="_blank"
          rel="noreferrer"
          className={styles.link}
        >
          GitHub
          <span className="visually-hidden"> (새 창)</span>
        </a>
      </nav>
    </footer>
  )
}
