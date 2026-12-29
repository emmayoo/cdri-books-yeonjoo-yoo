import { describe, expect, test } from 'vitest'
import type { KakaoBookDocument } from './kakaoTypes'
import { toBook } from './toBook'

const THUMBNAIL_URL =
  'https://search1.kakaocdn.net/thumb/R120x174.q85/?fname=http%3A%2F%2Ft1.daumcdn.net%2Flbook%2Fimage%2F1467038'

function createDocument(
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
    thumbnail: THUMBNAIL_URL,
    status: '정상판매',
    ...overrides,
  }
}

describe('toBook', () => {
  test('카카오 응답을 화면에서 쓰는 책 정보로 바꾼다', () => {
    expect(toBook(createDocument())).toEqual({
      id: '9788996991342',
      title: '미움받을 용기',
      contents: '책 소개',
      authors: ['기시미 이치로', '고가 후미타케'],
      translators: ['전경아'],
      publisher: '인플루엔셜',
      publishedDate: '2014-11-17',
      price: 14900,
      salePrice: 13410,
      thumbnailUrl: THUMBNAIL_URL,
      coverUrl: 'https://t1.daumcdn.net/lbook/image/1467038',
      detailUrl: 'https://search.daum.net/search?w=bookpage&bookId=1467038',
      status: '정상판매',
    })
  })

  test.each([
    { isbn: '8996991341', id: '8996991341' },
    { isbn: ' 9788996991342', id: '9788996991342' },
    {
      isbn: '',
      id: 'https://search.daum.net/search?w=bookpage&bookId=1467038',
    },
  ])('ISBN이 "$isbn"이면 id는 $id이다', ({ isbn, id }) => {
    expect(toBook(createDocument({ isbn })).id).toBe(id)
  })

  test.each([-1, 0, 14900])(
    '할인가가 %i이면 할인가가 없는 책으로 본다',
    (sale_price) => {
      expect(toBook(createDocument({ sale_price })).salePrice).toBeNull()
    },
  )

  test('표지와 출간일이 비어 있으면 null로 바꾼다', () => {
    expect(
      toBook(createDocument({ thumbnail: '', datetime: '' })),
    ).toMatchObject({
      thumbnailUrl: null,
      coverUrl: null,
      publishedDate: null,
    })
  })

  test('썸네일 주소에 원본 주소가 없으면 썸네일을 표지로 쓴다', () => {
    const thumbnail = 'https://example.com/cover.jpg'

    expect(toBook(createDocument({ thumbnail })).coverUrl).toBe(thumbnail)
  })
})
