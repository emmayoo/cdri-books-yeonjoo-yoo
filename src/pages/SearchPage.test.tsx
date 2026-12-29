import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { MemoryRouter } from 'react-router'
import { describe, expect, test, vi } from 'vitest'
import { createKakaoBook } from '@/test/createKakaoBook'
import { server } from '@/test/server'
import { SearchPage } from './SearchPage'

function mockBooks(titles: string[]) {
  server.use(
    http.get('/api/books', () =>
      HttpResponse.json({
        meta: {
          total_count: titles.length,
          pageable_count: titles.length,
          is_end: true,
        },
        documents: titles.map((title, index) =>
          createKakaoBook({ title, isbn: `978000000000${index}` }),
        ),
      }),
    ),
  )
}

function renderSearchPage(path = '/') {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  })

  render(
    <QueryClientProvider client={queryClient}>
      <MemoryRouter initialEntries={[path]}>
        <SearchPage />
      </MemoryRouter>
    </QueryClientProvider>,
  )
}

describe('SearchPage', () => {
  test('검색어를 입력하고 Enter를 누르면 결과를 보여준다', async () => {
    const user = userEvent.setup()
    mockBooks(['조용한 등대지기', '해녀의 달력'])
    renderSearchPage()

    expect(screen.getByText('어떤 책을 찾으세요?')).toBeInTheDocument()

    await user.type(
      screen.getByRole('textbox', { name: '도서 검색어' }),
      '바다{Enter}',
    )

    expect(
      await screen.findByRole('heading', { name: '조용한 등대지기' }),
    ).toBeInTheDocument()
    expect(screen.getByRole('status')).toHaveTextContent('총 2건')
    expect(
      screen.getByRole('link', { name: /해녀의 달력 구매하기/ }),
    ).toHaveAttribute('target', '_blank')
  })

  test('결과가 없으면 0건과 안내를 보여주고 검색어를 지울 수 있다', async () => {
    const user = userEvent.setup()
    mockBooks([])
    renderSearchPage('/?query=없는책')

    expect(
      await screen.findByText('검색된 결과가 없습니다.'),
    ).toBeInTheDocument()
    expect(screen.getByRole('status')).toHaveTextContent('총 0건')

    await user.click(screen.getByRole('button', { name: '검색어 지우기' }))

    expect(screen.getByText('어떤 책을 찾으세요?')).toBeInTheDocument()
    expect(screen.getByRole('textbox', { name: '도서 검색어' })).toHaveValue('')
  })

  test('요청이 실패하면 원인을 알리고 다시 시도할 수 있다', async () => {
    const user = userEvent.setup()
    server.use(
      http.get('/api/books', () =>
        HttpResponse.json({ code: -10 }, { status: 400 }),
      ),
    )
    renderSearchPage('/?query=바다')

    expect(await screen.findByRole('alert')).toHaveTextContent(
      '검색 요청이 많아',
    )

    mockBooks(['조용한 등대지기'])
    await user.click(screen.getByRole('button', { name: '다시 시도' }))

    expect(
      await screen.findByRole('heading', { name: '조용한 등대지기' }),
    ).toBeInTheDocument()
  })

  test('목록에 할인가를 보여주고 상세보기로 책 소개를 펼친다', async () => {
    const user = userEvent.setup()
    mockBooks(['조용한 등대지기'])
    renderSearchPage('/?query=바다')

    const results = within(
      await screen.findByRole('region', { name: '검색 결과' }),
    )
    const toggle = results.getByRole('button', {
      name: '조용한 등대지기 상세보기',
      expanded: false,
    })

    expect(results.getByText('14,900원')).toBeInTheDocument()
    expect(results.getByText('13,410원')).toBeInTheDocument()

    await user.click(toggle)

    expect(toggle).toHaveAttribute('aria-expanded', 'true')
  })

  test('책장에서 다음 책을 고르면 그 책을 구매할 수 있다', async () => {
    const user = userEvent.setup()
    mockBooks(['조용한 등대지기', '해녀의 달력'])
    renderSearchPage('/?query=바다')

    const bookshelf = within(
      await screen.findByRole('region', { name: '책장' }),
    )

    await user.click(bookshelf.getByRole('button', { name: '다음 책' }))

    expect(
      bookshelf.getByRole('link', { name: /해녀의 달력 구매하기/ }),
    ).toBeInTheDocument()
  })

  test('정렬을 바꾸고 목록 끝에 닿으면 같은 정렬로 다음 책을 불러온다', async () => {
    const user = userEvent.setup()
    const requests: string[] = []

    vi.stubGlobal(
      'IntersectionObserver',
      class {
        constructor(callback: (entries: object[]) => void) {
          this.observe = () => callback([{ isIntersecting: true }])
        }
        observe: () => void
        disconnect() {}
      },
    )
    server.use(
      http.get('/api/books', ({ request }) => {
        const { searchParams } = new URL(request.url)
        const page = Number(searchParams.get('page'))

        requests.push(`${searchParams.get('sort')} ${page}`)

        return HttpResponse.json({
          meta: { total_count: 2, pageable_count: 2, is_end: page === 2 },
          documents: [
            createKakaoBook({ title: `${page}번째 책`, isbn: String(page) }),
          ],
        })
      }),
    )
    renderSearchPage('/?query=바다')

    expect(
      await screen.findByRole('heading', { name: '2번째 책' }),
    ).toBeInTheDocument()

    await user.click(screen.getByRole('radio', { name: '최신순' }))
    await waitFor(() =>
      expect(requests).toEqual([
        'accuracy 1',
        'accuracy 2',
        'latest 1',
        'latest 2',
      ]),
    )
  })
})
