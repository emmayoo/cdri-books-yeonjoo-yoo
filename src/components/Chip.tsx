import type { ReactNode } from 'react'
import { CloseIcon } from './icons'
import styles from './Chip.module.css'

interface ChipProps {
  variant?: 'surface' | 'control' | 'tint'
  children: ReactNode
  removeLabel?: string
  onClick?: () => void
  onRemove?: () => void
}

export function Chip({
  variant = 'control',
  children,
  removeLabel,
  onClick,
  onRemove,
}: ChipProps) {
  return (
    <span className={`${styles.chip} ${styles[variant]}`}>
      {onClick ? (
        <button type="button" className={styles.content} onClick={onClick}>
          {children}
        </button>
      ) : (
        <span className={styles.content}>{children}</span>
      )}
      {onRemove && (
        <button
          type="button"
          className={styles.remove}
          aria-label={removeLabel}
          onClick={onRemove}
        >
          <CloseIcon size={14} />
        </button>
      )}
    </span>
  )
}
