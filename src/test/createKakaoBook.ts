import type { KakaoBookDocument } from '@/features/book/kakaoTypes'

export function createKakaoBook(
  overrides: Partial<KakaoBookDocument> = {},
): KakaoBookDocument {
  return {
    title: '미움받을 용기',
    contents: '책 소개',
    url: 'https://search.daum.net/search?w=bookpage&bookId=1467038',
    isbn: '8996991341 9788996991342',
    datetime: '2014-11-17T00:00:00.000+09:00',
    authors: ['기시미 이치로', '고가 후미타케'],
    publisher: '인플루엔셜',
    translators: ['전경아'],
    price: 14900,
    sale_price: 13410,
    thumbnail:
      'https://search1.kakaocdn.net/thumb/R120x174.q85/?fname=http%3A%2F%2Ft1.daumcdn.net%2Flbook%2Fimage%2F1467038',
    status: '정상판매',
    ...overrides,
  }
}
