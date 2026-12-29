import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { MemoryRouter } from 'react-router'
import { describe, expect, test } from 'vitest'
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
})
