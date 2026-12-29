import { expect, test } from 'vitest'
import { formatYearMonth } from './formatYearMonth'

test.each([
  { language: 'ko', expected: '2014년 11월' },
  { language: 'en', expected: 'November 2014' },
] as const)('$language 출간일은 $expected로 표시한다', (item) => {
  expect(formatYearMonth('2014-11-01', item.language)).toBe(item.expected)
})
