import { expect, test } from 'vitest'
import { getErrorReason } from './BookApiError'

test.each([
  { status: 429, code: undefined, reason: 'quota' },
  { status: 400, code: -10, reason: 'quota' },
  { status: 401, code: -401, reason: 'unauthorized' },
  { status: 403, code: -3, reason: 'unauthorized' },
  { status: 503, code: -9798, reason: 'maintenance' },
  { status: 400, code: -2, reason: 'unknown' },
  { status: 502, code: undefined, reason: 'unknown' },
])('$status 상태와 $code 코드는 $reason 에러다', ({ status, code, reason }) => {
  expect(getErrorReason(status, code)).toBe(reason)
})
