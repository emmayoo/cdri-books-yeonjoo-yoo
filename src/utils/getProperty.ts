export function getProperty(data: unknown, name: string): unknown {
  if (typeof data !== 'object' || data === null) return undefined

  return Reflect.get(data, name)
}
