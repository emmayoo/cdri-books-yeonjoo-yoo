import {
  BookApiError,
  type BookApiErrorReason,
} from '@/features/book/BookApiError'

const UNRETRYABLE_REASONS: BookApiErrorReason[] = ['invalid', 'unauthorized']

export function getSearchErrorReason(error: Error): BookApiErrorReason {
  return error instanceof BookApiError ? error.reason : 'unknown'
}

export function isRetryable(reason: BookApiErrorReason): boolean {
  return !UNRETRYABLE_REASONS.includes(reason)
}
