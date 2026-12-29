import { useEffect, useEffectEvent, useState } from 'react'
import { useLanguage } from '@/i18n/useLanguage'
import { Button } from './Button'
import { CloseIcon } from './icons'
import styles from './Toast.module.css'

const TOAST_DURATION = 3500

interface ToastProps {
  title: string
  message: string
  imageUrl?: string | null
  actionLabel: string
  onAction: () => void
  onClose: () => void
}

export function Toast({
  title,
  message,
  imageUrl,
  actionLabel,
  onAction,
  onClose,
}: ToastProps) {
  const { messages } = useLanguage()
  const [isHovered, setIsHovered] = useState(false)
  const [isFocused, setIsFocused] = useState(false)
  const isPaused = isHovered || isFocused
  const handleTimeout = useEffectEvent(onClose)

  useEffect(() => {
    if (isPaused) return

    const timer = setTimeout(() => handleTimeout(), TOAST_DURATION)

    return () => clearTimeout(timer)
  }, [isPaused])

  return (
    <div
      className={styles.toast}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsFocused(true)}
      onBlur={() => setIsFocused(false)}
    >
      {imageUrl && <img className={styles.image} src={imageUrl} alt="" />}
      <p className={styles.text}>
        <strong className={styles.title}>{title}</strong>
        {message}
      </p>
      <Button variant="surface" className={styles.action} onClick={onAction}>
        {actionLabel}
      </Button>
      <button
        type="button"
        className={styles.close}
        aria-label={messages.common.closeNotification}
        onClick={onClose}
      >
        <CloseIcon size={18} />
      </button>
      {!isPaused && (
        <span
          aria-hidden="true"
          className={styles.timer}
          style={{ animationDuration: `${TOAST_DURATION}ms` }}
        />
      )}
    </div>
  )
}
