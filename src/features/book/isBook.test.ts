import { expect, test } from 'vitest'
import { createKakaoBook } from '@/test/createKakaoBook'
import { isBook } from './isBook'
import { toBook } from './toBook'

const book = toBook(createKakaoBook())

test('API 응답으로 만든 책은 저장했다가 불러와도 올바른 책이다', () => {
  expect(isBook(JSON.parse(JSON.stringify(book)))).toBe(true)
})

test('API 응답에 표지와 판매 상태가 없어도 올바른 책이다', () => {
  const kakaoBook = createKakaoBook({ thumbnail: undefined, status: undefined })

  expect(isBook(JSON.parse(JSON.stringify(toBook(kakaoBook))))).toBe(true)
})

test.each([
  { authors: [1, {}] },
  { translators: null },
  { thumbnailUrl: 1 },
  { coverUrl: {} },
  { status: null },
])('%o 값이 있으면 올바른 책이 아니다', (fields) => {
  expect(isBook({ ...book, ...fields })).toBe(false)
})
