import { decodeHtmlEntities } from '@/utils/decodeHtmlEntities'
import { isHttpUrl } from '@/utils/isHttpUrl'
import type { KakaoBookDocument } from './kakaoTypes'
import type { Book } from './types'

function pickIsbn(isbn: string): string | null {
  const candidates = isbn.split(' ').filter(Boolean)

  return candidates.find(({ length }) => length === 13) ?? candidates[0] ?? null
}

function getCoverUrl(thumbnailUrl: string): string | null {
  if (!URL.canParse(thumbnailUrl)) return null

  const originalUrl = new URL(thumbnailUrl).searchParams.get('fname')

  return originalUrl?.replace(/^http:/, 'https:') || thumbnailUrl
}

export function toBook(kakaoBook: KakaoBookDocument): Book {
  const { price, sale_price: salePrice } = kakaoBook
  const isDiscounted = salePrice > 0 && salePrice < price

  return {
    id: pickIsbn(kakaoBook.isbn) ?? kakaoBook.url,
    title: kakaoBook.title,
    contents: decodeHtmlEntities(kakaoBook.contents),
    authors: kakaoBook.authors,
    translators: kakaoBook.translators,
    publisher: kakaoBook.publisher,
    publishedDate: kakaoBook.datetime.slice(0, 10) || null,
    price,
    salePrice: isDiscounted ? salePrice : null,
    thumbnailUrl: kakaoBook.thumbnail || null,
    coverUrl: getCoverUrl(kakaoBook.thumbnail),
    detailUrl: isHttpUrl(kakaoBook.url) ? kakaoBook.url : null,
    status: kakaoBook.status,
  }
}
