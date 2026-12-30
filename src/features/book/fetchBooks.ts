import { getProperty } from '@/utils/getProperty'
import { BookApiError, getErrorReason } from './BookApiError'
import type { KakaoBookDocument, KakaoSearchResponse } from './kakaoTypes'
import { toBook } from './toBook'
import type { BookSearchCondition, BookSearchPage } from './types'

const DEFAULT_SIZE = 10
const TIMEOUT = 10_000

interface FetchBooksParams extends BookSearchCondition {
  page: number
  size?: number
}

function isKakaoBookResponse(
  data: unknown,
): data is KakaoSearchResponse<KakaoBookDocument> {
  const meta = getProperty(data, 'meta')
  const documents = getProperty(data, 'documents')

  return (
    typeof getProperty(meta, 'total_count') === 'number' &&
    typeof getProperty(meta, 'is_end') === 'boolean' &&
    Array.isArray(documents) &&
    documents.every((item) => typeof item === 'object' && item !== null)
  )
}

function getErrorCode(data: unknown): number | undefined {
  if (typeof data !== 'object' || data === null || !('code' in data)) return

  return typeof data.code === 'number' ? data.code : undefined
}

async function requestBooks(
  params: URLSearchParams,
  signal: AbortSignal,
): Promise<Response> {
  try {
    return await fetch(`/api/books?${params}`, {
      signal: AbortSignal.any([signal, AbortSignal.timeout(TIMEOUT)]),
    })
  } catch (error) {
    if (signal.aborted) throw error

    throw new BookApiError('network')
  }
}

async function readBody(
  response: Response,
  signal: AbortSignal,
): Promise<unknown> {
  try {
    return await response.json()
  } catch (error) {
    if (signal.aborted) throw error
    if (!response.ok || error instanceof SyntaxError) return null

    throw new BookApiError('network')
  }
}

export async function fetchBooks(
  { query, sort, target, page, size = DEFAULT_SIZE }: FetchBooksParams,
  signal: AbortSignal,
): Promise<BookSearchPage> {
  const params = new URLSearchParams({
    query,
    page: String(page),
    size: String(size),
  })

  if (sort) params.set('sort', sort)
  if (target) params.set('target', target)

  const response = await requestBooks(params, signal)
  const data = await readBody(response, signal)

  if (!response.ok) {
    throw new BookApiError(getErrorReason(response.status, getErrorCode(data)))
  }

  if (!isKakaoBookResponse(data)) throw new BookApiError('unknown')

  return {
    books: data.documents.map(toBook),
    totalCount: data.meta.total_count,
    isLastPage: data.meta.is_end,
  }
}
