export type BookApiErrorReason =
  | 'network'
  | 'quota'
  | 'invalid'
  | 'unauthorized'
  | 'maintenance'
  | 'server'
  | 'unknown'

const QUOTA_EXCEEDED_CODE = -10
const MAINTENANCE_CODE = -9798

export function getErrorReason(
  status: number,
  code?: number,
): BookApiErrorReason {
  if (status === 429 || code === QUOTA_EXCEEDED_CODE) return 'quota'
  if (status === 401 || status === 403) return 'unauthorized'
  if (status === 503 || code === MAINTENANCE_CODE) return 'maintenance'
  if (status === 400) return 'invalid'
  if (status >= 500) return 'server'

  return 'unknown'
}

export class BookApiError extends Error {
  readonly reason: BookApiErrorReason

  constructor(reason: BookApiErrorReason) {
    super(`Book API error: ${reason}`)
    this.name = 'BookApiError'
    this.reason = reason
  }
}
