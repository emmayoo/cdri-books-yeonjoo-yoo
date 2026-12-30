import { useEffect, useRef } from 'react'
import { RepositoryLink } from '@/components/RepositoryLink'
import { SegmentedControl } from '@/components/SegmentedControl'
import { useLanguage } from '@/i18n/useLanguage'
import styles from './SettingsSheet.module.css'
import { THEMES, useSettingsStore } from './useSettingsStore'

const LANGUAGE_OPTIONS = [
  { value: 'ko', label: '한국어' },
  { value: 'en', label: 'English' },
] as const

interface SettingsSheetProps {
  onClose: () => void
}

export function SettingsSheet({ onClose }: SettingsSheetProps) {
  const { language, messages } = useLanguage()
  const theme = useSettingsStore((state) => state.theme)
  const setTheme = useSettingsStore((state) => state.setTheme)
  const setLanguage = useSettingsStore((state) => state.setLanguage)
  const sheetRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    sheetRef.current?.querySelector<HTMLElement>('input:checked')?.focus()
  }, [])

  return (
    <>
      <button
        type="button"
        tabIndex={-1}
        aria-hidden="true"
        className={styles.backdrop}
        onClick={onClose}
      />
      <dialog
        ref={sheetRef}
        open
        className={styles.sheet}
        aria-label={messages.settings.title}
      >
        <h2 className={styles.title}>{messages.settings.title}</h2>
        <SegmentedControl
          variant="block"
          label={messages.settings.theme}
          value={theme}
          options={THEMES.map((value) => ({
            value,
            label: messages.settings.themes[value],
          }))}
          onValueChange={setTheme}
        />
        <SegmentedControl
          variant="block"
          label={messages.settings.language}
          value={language}
          options={LANGUAGE_OPTIONS}
          onValueChange={setLanguage}
        />
        <div className={styles.about}>
          <p>{messages.navigation.dataSource}</p>
          <RepositoryLink className={styles.repository} />
        </div>
      </dialog>
    </>
  )
}
