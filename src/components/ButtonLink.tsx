import { Link, type LinkProps } from 'react-router'
import { getButtonClassName, type ButtonStyleProps } from './getButtonClassName'

type ButtonLinkProps = ButtonStyleProps & LinkProps

export function ButtonLink({
  variant,
  size,
  className,
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      className={getButtonClassName({ variant, size, className })}
      {...props}
    />
  )
}
