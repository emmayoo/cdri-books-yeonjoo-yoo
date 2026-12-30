import { useMatch } from 'react-router'
import { QuickSettings } from '@/features/settings/QuickSettings'
import styles from './Header.module.css'
import { Logo } from './Logo'
import { Navigation } from './Navigation'

export function Header() {
  const isFavoritesPage = useMatch('/favorites') !== null

  return (
    <header
      className={`${styles.header} ${isFavoritesPage ? styles.favorites : ''}`}
    >
      <Logo />
      <Navigation />
      <div className={styles.settings}>
        <QuickSettings />
      </div>
    </header>
  )
}
