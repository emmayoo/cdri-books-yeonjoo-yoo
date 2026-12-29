import { isString } from './isString'

export function isDateText(value: unknown): value is string {
  return isString(value) && !Number.isNaN(Date.parse(value))
}
