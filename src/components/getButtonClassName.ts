import styles from './Button.module.css'

export interface ButtonStyleProps {
  variant?: 'primary' | 'surface' | 'control'
  size?: 'medium' | 'large'
  className?: string
}

export function getButtonClassName({
  variant = 'primary',
  size = 'medium',
  className = '',
}: ButtonStyleProps): string {
  return [styles.button, styles[variant], styles[size], className]
    .filter(Boolean)
    .join(' ')
}
