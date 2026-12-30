import { http, HttpResponse } from 'msw'
import { afterEach, expect, test, vi } from 'vitest'
import { server } from '@/test/server'
import { fetchBooks } from './fetchBooks'

function requestBooks() {
  return fetchBooks({ query: '용기', page: 1 }, new AbortController().signal)
}

/** msw는 본문이 끊기면 요청 자체를 실패시키기 때문에 fetch를 직접 바꿈 */
function mockBrokenResponse(status: number) {
  const body = new ReadableStream({
    start(controller) {
      controller.enqueue(new TextEncoder().encode('{"meta"'))
      controller.error(new TypeError('connection lost'))
    },
  })

  vi.spyOn(globalThis, 'fetch').mockResolvedValue(
    new Response(body, { status }),
  )
}

afterEach(() => {
  vi.restoreAllMocks()
})

test('응답을 받는 도중 연결이 끊기면 network 에러다', async () => {
  mockBrokenResponse(200)

  await expect(requestBooks()).rejects.toMatchObject({ reason: 'network' })
})

test('에러 응답은 본문을 읽지 못해도 상태 코드로 구분한다', async () => {
  mockBrokenResponse(503)

  await expect(requestBooks()).rejects.toMatchObject({ reason: 'maintenance' })
})

test('JSON이 아닌 응답은 unknown 에러다', async () => {
  server.use(http.get('/api/books', () => HttpResponse.html('<html></html>')))

  await expect(requestBooks()).rejects.toMatchObject({ reason: 'unknown' })
})

test.each([
  { name: 'meta가 null인', body: { meta: null, documents: [] } },
  { name: 'meta가 비어 있는', body: { meta: {}, documents: [] } },
  {
    name: '책이 객체가 아닌',
    body: { meta: { total_count: 1, is_end: true }, documents: [null] },
  },
])('$name 응답은 unknown 에러다', async ({ body }) => {
  server.use(http.get('/api/books', () => HttpResponse.json(body)))

  await expect(requestBooks()).rejects.toMatchObject({ reason: 'unknown' })
})
