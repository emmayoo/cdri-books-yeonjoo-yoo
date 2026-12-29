import { useId, type CSSProperties } from 'react'
import styles from './SegmentedControl.module.css'

interface SegmentedControlOption<T extends string> {
  value: T
  label: string
}

interface SegmentedControlProps<T extends string> {
  label: string
  value: T
  options: readonly SegmentedControlOption<T>[]
  variant?: 'track' | 'block'
  onValueChange: (value: T) => void
}

export function SegmentedControl<T extends string>({
  label,
  value,
  options,
  variant = 'track',
  onValueChange,
}: SegmentedControlProps<T>) {
  const name = useId()
  const style = {
    '--count': options.length,
    '--index': options.findIndex((option) => option.value === value),
  } as CSSProperties

  return (
    <fieldset className={`${styles.control} ${styles[variant]}`} style={style}>
      <legend
        className={variant === 'track' ? 'visually-hidden' : styles.legend}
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
