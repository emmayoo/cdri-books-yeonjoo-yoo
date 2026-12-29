import { Outlet, ScrollRestoration } from 'react-router'
import { FavoriteToast } from '@/features/favorites/FavoriteToast'
import { useIsScrolled } from '@/hooks/useIsScrolled'
import { useLanguage } from '@/i18n/useLanguage'
import { Footer } from './Footer'
import { getScrollKey } from './getScrollKey'
import { Header } from './Header'
import styles from './Layout.module.css'
import { useHeadingFocus } from './useHeadingFocus'

const MAIN_ID = 'main'

export function Layout() {
  const { messages } = useLanguage()
  const mainRef = useHeadingFocus()
  const isScrolled = useIsScrolled()

  return (
    <div className={styles.layout} data-scrolled={isScrolled || undefined}>
      <a href={`#${MAIN_ID}`} className={styles.skipLink}>
        {messages.common.skipToContent}
      </a>
      <Header />
      <main ref={mainRef} id={MAIN_ID} tabIndex={-1} className={styles.main}>
        <Outlet />
      </main>
      <Footer />
      <FavoriteToast />
      <ScrollRestoration getKey={getScrollKey} />
    </div>
  )
}
