const KAKAO_BOOK_SEARCH_URL = 'https://dapi.kakao.com/v3/search/book'
const SORTS = ['accuracy', 'latest']
const TARGETS = ['title', 'isbn', 'publisher', 'person']
const MAX_QUERY_LENGTH = 100
const MAX_PAGE = 50
const MAX_SIZE = 50
const TIMEOUT = 8000

function isInRange(value: string, max: number): boolean {
  return /^\d+$/.test(value) && Number(value) >= 1 && Number(value) <= max
}

const PARAM_VALIDATORS: Record<string, (value: string) => boolean> = {
  query: (value) => value.trim() !== '' && value.length <= MAX_QUERY_LENGTH,
  sort: (value) => SORTS.includes(value),
  target: (value) => TARGETS.includes(value),
  page: (value) => isInRange(value, MAX_PAGE),
  size: (value) => isInRange(value, MAX_SIZE),
}

function pickValidParams(
  searchParams: URLSearchParams,
): URLSearchParams | null {
  if (!searchParams.has('query')) return null

  const params = new URLSearchParams()

  for (const [name, isValid] of Object.entries(PARAM_VALIDATORS)) {
    const value = searchParams.get(name)

    if (value === null) continue
    if (!isValid(value)) return null

    params.set(name, value)
  }

  return params
}

function createErrorResponse(status: number, code?: number): Response {
  return Response.json(
    { code },
    { status, headers: { 'Cache-Control': 'no-store' } },
  )
}

async function readErrorCode(response: Response): Promise<number | undefined> {
  const body: unknown = await response.json().catch(() => null)

  if (typeof body !== 'object' || body === null || !('code' in body)) return

  return typeof body.code === 'number' ? body.code : undefined
}

export async function GET(request: Request): Promise<Response> {
  const params = pickValidParams(new URL(request.url).searchParams)

  if (!params) return createErrorResponse(400)

  try {
    const response = await fetch(`${KAKAO_BOOK_SEARCH_URL}?${params}`, {
      headers: { Authorization: `KakaoAK ${process.env.KAKAO_REST_API_KEY}` },
      signal: AbortSignal.timeout(TIMEOUT),
    })

    if (!response.ok) {
      return createErrorResponse(response.status, await readErrorCode(response))
    }

    return Response.json(await response.json(), {
      headers: { 'Cache-Control': 'public, max-age=0, s-maxage=300' },
    })
  } catch (error) {
    console.error(
      'Kakao book search failed:',
      error instanceof Error ? error.name : 'UnknownError',
    )

    return createErrorResponse(502)
  }
}
