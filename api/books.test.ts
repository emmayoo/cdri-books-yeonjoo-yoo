import { afterEach, describe, expect, test, vi } from 'vitest'
import { GET } from './books.ts'

const API_KEY = 'test-key'

function requestBooks(search: string): Promise<Response> {
  return GET(new Request(`https://example.com/api/books?${search}`))
}

function mockKakao(response: Response) {
  vi.stubEnv('KAKAO_REST_API_KEY', API_KEY)

  return vi.spyOn(globalThis, 'fetch').mockResolvedValue(response)
}

afterEach(() => {
  vi.restoreAllMocks()
  vi.unstubAllEnvs()
})

describe('GET /api/books', () => {
  test('허용한 값만 API 키와 함께 카카오에 전달한다', async () => {
    const fetchMock = mockKakao(Response.json({ documents: [] }))

    const response = await requestBooks('query=sea&page=2&callback=evil')

    expect(response.status).toBe(200)
    expect(fetchMock).toHaveBeenCalledWith(
      'https://dapi.kakao.com/v3/search/book?query=sea&page=2',
      expect.objectContaining({
        headers: { Authorization: `KakaoAK ${API_KEY}` },
      }),
    )
  })

  test.each([
    'page=1',
    'query=',
    'query=sea&page=51',
    'query=sea&size=0',
    'query=sea&target=url',
    `query=${'a'.repeat(101)}`,
  ])(
    '잘못된 요청(%s)은 카카오를 호출하지 않고 400을 보낸다',
    async (search) => {
      const fetchMock = mockKakao(Response.json({}))

      const response = await requestBooks(search)

      expect(response.status).toBe(400)
      expect(fetchMock).not.toHaveBeenCalled()
    },
  )

  test('카카오 에러는 상태와 코드만 전달하고 메시지는 숨긴다', async () => {
    mockKakao(
      Response.json({ code: -10, msg: `limit ${API_KEY}` }, { status: 400 }),
    )

    const response = await requestBooks('query=sea')

    expect(response.status).toBe(400)
    expect(await response.json()).toEqual({ code: -10 })
  })

  test('카카오에 연결하지 못하면 502를 보내고 API 키 없이 원인만 기록한다', async () => {
    const logSpy = vi.spyOn(console, 'error').mockImplementation(() => {})
    mockKakao(Response.json({})).mockRejectedValue(
      new TypeError(`fetch failed ${API_KEY}`),
    )

    const response = await requestBooks('query=sea')

    expect(response.status).toBe(502)
    expect(logSpy).toHaveBeenCalledWith(
      'Kakao book search failed:',
      'TypeError',
    )
  })
})
