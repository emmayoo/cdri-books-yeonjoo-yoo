import type { KeyboardEvent } from 'react'
import { ChevronDownIcon } from './icons'
import styles from './Select.module.css'

interface SelectOption<T extends string> {
  value: T
  label: string
}

interface SelectProps<T extends string> {
  label: string
  value: T
  options: readonly SelectOption<T>[]
  onValueChange: (value: T) => void
}

export function Select<T extends string>({
  label,
  value,
  options,
  onValueChange,
}: SelectProps<T>) {
  const handleChange = (selectedValue: string) => {
    const option = options.find((item) => item.value === selectedValue)

    if (option) onValueChange(option.value)
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLSelectElement>) => {
    if (event.key !== 'Escape' || !CSS.supports('selector(:open)')) return
    if (event.currentTarget.matches(':open')) event.stopPropagation()
  }

  return (
    <span className={styles.field}>
      <select
        className={styles.select}
        aria-label={label}
        value={value}
        onChange={(event) => handleChange(event.target.value)}
        onKeyDown={handleKeyDown}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <span className={styles.icon}>
        <ChevronDownIcon size={18} />
      </span>
    </span>
  )
}
