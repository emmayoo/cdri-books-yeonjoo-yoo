import { Link } from 'react-router'
import { useLanguage } from '@/i18n/useLanguage'
import styles from './Footer.module.css'
import { NAV_ITEMS } from './navItems'
import { useLastSearch } from './useLastSearch'

const REPOSITORY_URL = 'https://github.com/emmayoo/cdri-books-yeonjoo-yoo'

export function Footer() {
  const { messages } = useLanguage()
  const lastSearch = useLastSearch()

  return (
    <footer className={styles.footer}>
      <div>
        <p className={styles.logo}>CERTICOS BOOKS</p>
        <p className={styles.description}>{messages.navigation.dataSource}</p>
      </div>
      <nav aria-label={messages.navigation.footer} className={styles.nav}>
        {NAV_ITEMS.map(({ id, to }) => (
          <Link
            key={id}
            {...(id === 'search' ? lastSearch : { to })}
            className={styles.link}
          >
            {messages.navigation[id].label}
          </Link>
        ))}
        <a
          href={REPOSITORY_URL}
          target="_blank"
          rel="noreferrer"
          className={styles.link}
        >
          GitHub
          <span className="visually-hidden"> {messages.common.newWindow}</span>
        </a>
      </nav>
    </footer>
  )
}
