import { Link, NavLink } from 'react-router'
import styles from './Header.module.css'
import { NAV_ITEMS } from './navigation'
import { useLastSearch } from './useLastSearch'

export function Header() {
  const lastSearch = useLastSearch()

  return (
    <header className={styles.header}>
      <Link to="/" className={styles.logo}>
        CERTICOS BOOKS
      </Link>
      <nav aria-label="주 메뉴" className={styles.nav}>
        {NAV_ITEMS.map(({ to, label, shortLabel, Icon }) => (
          <NavLink
            key={to}
            {...(to === '/' ? lastSearch : { to })}
            className={styles.link}
          >
            <span className={styles.icon}>
              <Icon size={19} />
            </span>
            <span className={styles.label}>{label}</span>
            <span className={styles.shortLabel}>{shortLabel}</span>
          </NavLink>
        ))}
      </nav>
    </header>
  )
}
