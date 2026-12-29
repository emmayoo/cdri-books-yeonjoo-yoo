import { decodeHtmlEntities } from '@/utils/decodeHtmlEntities'
import { isDateText } from '@/utils/isDateText'
import { isHttpUrl } from '@/utils/isHttpUrl'
import { isString } from '@/utils/isString'
import type { KakaoBookDocument } from './kakaoTypes'
import type { Book } from './types'

function toText(value: unknown): string {
  return isString(value) ? value : ''
}

function toNames(value: unknown): string[] {
  return Array.isArray(value) ? value.filter(isString) : []
}

function toDate(value: unknown): string | null {
  const date = toText(value).slice(0, 10)

  return isDateText(date) ? date : null
}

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
    id: pickIsbn(toText(kakaoBook.isbn)) ?? kakaoBook.url,
    title: toText(kakaoBook.title),
    contents: decodeHtmlEntities(toText(kakaoBook.contents)),
    authors: toNames(kakaoBook.authors),
    translators: toNames(kakaoBook.translators),
    publisher: toText(kakaoBook.publisher),
    publishedDate: toDate(kakaoBook.datetime),
    price: typeof price === 'number' ? price : null,
    salePrice: isDiscounted ? salePrice : null,
    thumbnailUrl: kakaoBook.thumbnail || null,
    coverUrl: getCoverUrl(kakaoBook.thumbnail),
    detailUrl: isHttpUrl(kakaoBook.url) ? kakaoBook.url : null,
    status: kakaoBook.status,
  }
}
