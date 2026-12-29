import { MoonIcon, SunIcon } from '@/components/icons'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { useLanguage } from '@/i18n/useLanguage'
import styles from './QuickSettings.module.css'
import { useSettingsStore } from './useSettingsStore'

export function QuickSettings() {
  const { language, messages } = useLanguage()
  const theme = useSettingsStore((state) => state.theme)
  const setTheme = useSettingsStore((state) => state.setTheme)
  const setLanguage = useSettingsStore((state) => state.setLanguage)
  const isSystemDark = useMediaQuery('(prefers-color-scheme: dark)')
  const isDark = theme === 'system' ? isSystemDark : theme === 'dark'

  const handleThemeToggle = () => {
    const isNextDark = !isDark

    if (isNextDark === isSystemDark) setTheme('system')
    else setTheme(isNextDark ? 'dark' : 'light')
  }

  return (
    <div className={styles.settings}>
      <button
        type="button"
        className={styles.button}
        aria-label={messages.settings.changeLanguage}
        onClick={() => setLanguage(language === 'ko' ? 'en' : 'ko')}
      >
        {messages.settings.nextLanguage}
      </button>
      <button
        type="button"
        className={styles.button}
        aria-label={
          isDark
            ? messages.settings.useLightTheme
            : messages.settings.useDarkTheme
        }
        onClick={handleThemeToggle}
      >
        {isDark ? <SunIcon size={20} /> : <MoonIcon size={20} />}
      </button>
    </div>
  )
}
