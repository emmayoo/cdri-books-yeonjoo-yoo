import { describe, expect, test } from 'vitest'
import { createKakaoBook } from '@/test/createKakaoBook'
import { toBook } from './toBook'

const THUMBNAIL_URL =
  'https://search1.kakaocdn.net/thumb/R120x174.q85/?fname=http%3A%2F%2Ft1.daumcdn.net%2Flbook%2Fimage%2F1467038'

describe('toBook', () => {
  test('카카오 응답을 화면에서 쓰는 책 정보로 바꾼다', () => {
    expect(toBook(createKakaoBook())).toEqual({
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
      coverUrl: THUMBNAIL_URL.replace('R120x174', 'R0x520'),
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
    expect(toBook(createKakaoBook({ isbn })).id).toBe(id)
  })

  test.each([-1, 0, 14900])(
    '할인가가 %i이면 할인가가 없는 책으로 본다',
    (sale_price) => {
      expect(toBook(createKakaoBook({ sale_price })).salePrice).toBeNull()
    },
  )

  test('표지와 출간일이 비어 있으면 null로 바꾼다', () => {
    expect(
      toBook(createKakaoBook({ thumbnail: '', datetime: '' })),
    ).toMatchObject({
      thumbnailUrl: null,
      coverUrl: null,
      publishedDate: null,
    })
  })

  test('책 소개의 HTML 문자를 원래 기호로 바꾼다', () => {
    const contents = '&lt;리액트&gt; R&amp;D &amp;lt;'

    expect(toBook(createKakaoBook({ contents })).contents).toBe(
      '<리액트> R&D &lt;',
    )
  })

  test('책 소개 끝에서 잘린 HTML 문자는 지운다', () => {
    const contents = '인수합병(M&amp'

    expect(toBook(createKakaoBook({ contents })).contents).toBe('인수합병(M')
  })

  test('http나 https가 아닌 상세 주소는 쓰지 않는다', () => {
    const url = 'javascript:alert(1)'

    expect(toBook(createKakaoBook({ url })).detailUrl).toBeNull()
  })

  test('썸네일 주소에서 크기를 바꿀 수 없으면 썸네일을 표지로 쓴다', () => {
    const thumbnail = 'https://example.com/cover.jpg'

    expect(toBook(createKakaoBook({ thumbnail })).coverUrl).toBe(thumbnail)
  })
})
