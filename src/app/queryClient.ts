import { QueryClient } from '@tanstack/react-query'
import {
  BookApiError,
  type BookApiErrorReason,
} from '@/features/book/BookApiError'

const MAX_RETRIES = 2
const RETRYABLE_REASONS: BookApiErrorReason[] = ['network', 'unknown']

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      networkMode: 'always',
      retry: (failureCount, error) =>
        failureCount < MAX_RETRIES &&
        error instanceof BookApiError &&
        RETRYABLE_REASONS.includes(error.reason),
    },
  },
})
