import { getProperty } from './getProperty'

export function getValidItems<T>(
  data: unknown,
  name: string,
  isValid: (item: unknown) => item is T,
): T[] {
  const items = getProperty(data, name)

  return Array.isArray(items) ? items.filter(isValid) : []
}
