import { useRef, type ComponentProps } from 'react'
import { CloseIcon } from './icons'
import styles from './TextField.module.css'

interface TextFieldProps extends Omit<
  ComponentProps<'input'>,
  'value' | 'onChange' | 'ref'
> {
  label: string
  value: string
  onValueChange: (value: string) => void
}

export function TextField({
  label,
  value,
  onValueChange,
  ...props
}: TextFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null)

  const handleClear = () => {
    onValueChange('')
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
      {value && (
        <button
          type="button"
          className={styles.clear}
          aria-label={`${label} 지우기`}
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
