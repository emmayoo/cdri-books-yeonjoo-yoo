import { Link } from 'react-router'
import { QuickSettings } from '@/features/settings/QuickSettings'
import styles from './Header.module.css'
import { Navigation } from './Navigation'

export function Header() {
  return (
    <header className={styles.header}>
      <Link to="/" className={styles.logo}>
        CERTICOS BOOKS
      </Link>
      <Navigation />
      <div className={styles.settings}>
        <QuickSettings />
      </div>
    </header>
  )
}
