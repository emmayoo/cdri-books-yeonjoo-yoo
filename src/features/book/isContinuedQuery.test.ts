import { expect, test } from 'vitest'
import { isContinuedQuery } from './isContinuedQuery'

test.each([
  { previousQuery: '바다', query: '바다의', expected: true },
  { previousQuery: '바다', query: '바당', expected: true },
  { previousQuery: '바다의', query: '바다', expected: true },
  { previousQuery: '바다', query: '하늘', expected: false },
  { previousQuery: '바', query: '하늘', expected: false },
])(
  '"$previousQuery"에서 "$query"로 바꾸면 $expected',
  ({ previousQuery, query, expected }) => {
    expect(isContinuedQuery(query, previousQuery)).toBe(expected)
  },
)
