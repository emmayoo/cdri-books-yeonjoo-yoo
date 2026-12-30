import { useId } from 'react'
import styles from './SegmentedControl.module.css'

interface SegmentedControlOption<T extends string> {
  value: T
  label: string
}

interface SegmentedControlProps<T extends string> {
  label: string
  value: T
  options: readonly SegmentedControlOption<T>[]
  variant?: 'text' | 'block'
  onValueChange: (value: T) => void
}

export function SegmentedControl<T extends string>({
  label,
  value,
  options,
  variant = 'text',
  onValueChange,
}: SegmentedControlProps<T>) {
  const name = useId()

  return (
    <fieldset className={`${styles.control} ${styles[variant]}`}>
      <legend
        className={variant === 'text' ? 'visually-hidden' : styles.legend}
      >
        {label}
      </legend>
      {options.map((option) => (
        <label key={option.value} className={styles.option}>
          <input
            type="radio"
            className="visually-hidden"
            name={name}
            checked={option.value === value}
            onChange={() => onValueChange(option.value)}
          />
          {option.label}
        </label>
      ))}
    </fieldset>
  )
}
