import { QueryClient } from '@tanstack/react-query'
import {
  BookApiError,
  type BookApiErrorReason,
} from '@/features/book/BookApiError'

const MAX_RETRIES = 1
const RETRYABLE_REASONS: BookApiErrorReason[] = ['network', 'server']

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
