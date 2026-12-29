import { useRef, useState } from 'react'
import { NavLink } from 'react-router'
import { SettingsIcon } from '@/components/icons'
import { SettingsSheet } from '@/features/settings/SettingsSheet'
import { useDismiss } from '@/hooks/useDismiss'
import { useLanguage } from '@/i18n/useLanguage'
import { NAV_ITEMS } from './navItems'
import styles from './Navigation.module.css'
import { useLastSearch } from './useLastSearch'

export function Navigation() {
  const { messages } = useLanguage()
  const lastSearch = useLastSearch()
  const [isSettingsOpen, setIsSettingsOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const settingsRef = useRef<HTMLButtonElement>(null)

  const closeSettings = () => setIsSettingsOpen(false)

  useDismiss(containerRef, isSettingsOpen, (isEscape) => {
    if (isEscape) settingsRef.current?.focus()

    closeSettings()
  })

  return (
    <div ref={containerRef}>
      <nav aria-label={messages.navigation.main} className={styles.nav}>
        {NAV_ITEMS.map(({ id, to, Icon }) => (
          <NavLink
            key={id}
            {...(id === 'search' ? lastSearch : { to })}
            className={styles.link}
            onClick={closeSettings}
          >
            <span className={styles.icon}>
              <Icon size={19} />
            </span>
            <span className={styles.label}>
              {messages.navigation[id].label}
            </span>
            <span className={styles.shortLabel}>
              {messages.navigation[id].shortLabel}
            </span>
          </NavLink>
        ))}
        <button
          ref={settingsRef}
          type="button"
          className={`${styles.link} ${styles.settings}`}
          aria-haspopup="dialog"
          aria-expanded={isSettingsOpen}
          onClick={() => setIsSettingsOpen(!isSettingsOpen)}
        >
          <SettingsIcon size={19} />
          {messages.settings.title}
        </button>
      </nav>
      {isSettingsOpen && <SettingsSheet onClose={closeSettings} />}
    </div>
  )
}
