import {
  BookApiError,
  type BookApiErrorReason,
} from '@/features/book/BookApiError'

export function getSearchErrorReason(error: Error): BookApiErrorReason {
  return error instanceof BookApiError ? error.reason : 'unknown'
}
