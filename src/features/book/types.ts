import type { KakaoBookSort, KakaoBookTarget } from './kakaoTypes'

export type BookSort = KakaoBookSort

export interface Book {
  id: string
  title: string
  contents: string
  authors: string[]
  translators: string[]
  publisher: string
  publishedDate: string | null
  price: number | null
  salePrice: number | null
  thumbnailUrl: string | null
  coverUrl: string | null
  detailUrl: string | null
  status: string
}

export interface BookSearchCondition {
  query: string
  sort?: BookSort
  target?: KakaoBookTarget
}

export interface BookSearchPage {
  books: Book[]
  totalCount: number
  isLastPage: boolean
}
