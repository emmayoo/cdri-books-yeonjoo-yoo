import { formatCount } from './formatCount'

export function formatPrice(price: number): string {
  return `${formatCount(price)}원`
}
