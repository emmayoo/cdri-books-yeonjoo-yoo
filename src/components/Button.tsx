import type { ComponentProps } from 'react'
import { getButtonClassName, type ButtonStyleProps } from './getButtonClassName'

type ButtonProps = ButtonStyleProps & ComponentProps<'button'>

export function Button({
  variant,
  size,
  className,
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={getButtonClassName({ variant, size, className })}
      {...props}
    />
  )
}
