import { useRef, type ComponentProps, type RefObject } from 'react'
import { useLanguage } from '@/i18n/useLanguage'
import { CloseIcon } from './icons'
import styles from './TextField.module.css'

interface TextFieldProps extends Omit<
  ComponentProps<'input'>,
  'value' | 'onChange' | 'ref'
> {
  label: string
  value: string
  ref?: RefObject<HTMLInputElement | null>
  onValueChange: (value: string) => void
  onEmptyClear?: () => void
}

export function TextField({
  label,
  value,
  ref,
  onValueChange,
  onEmptyClear,
  ...props
}: TextFieldProps) {
  const { messages } = useLanguage()
  const fallbackRef = useRef<HTMLInputElement>(null)
  const inputRef = ref ?? fallbackRef

  const handleClear = () => {
    if (value) onValueChange('')
    else onEmptyClear?.()

    inputRef.current?.focus()
  }

  return (
    <div className={styles.field}>
      <input
        ref={inputRef}
        type="text"
        className={styles.input}
        aria-label={label}
        value={value}
        onChange={(event) => onValueChange(event.target.value)}
        {...props}
      />
      {(value || onEmptyClear) && (
        <button
          type="button"
          className={styles.clear}
          aria-label={messages.common.clearInput(label)}
          onClick={handleClear}
        >
          <span className={styles.clearIcon}>
            <CloseIcon size={14} />
          </span>
        </button>
      )}
    </div>
  )
}
