import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import {
  act,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { MemoryRouter } from 'react-router'
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'
import { useExpandedBookStore } from '@/features/book/useExpandedBookStore'
import { ROTATION_INTERVAL } from '@/features/search/useBookshelf'
import { useRecentSearchStore } from '@/features/search/useRecentSearchStore'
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

function recordSearches() {
  const requests: string[] = []

  server.use(
    http.get('/api/books', ({ request }) => {
      const { searchParams } = new URL(request.url)

      requests.push(
        `${searchParams.get('target')} ${searchParams.get('query')}`,
      )

      return HttpResponse.json({
        meta: { total_count: 1, pageable_count: 1, is_end: true },
        documents: [createKakaoBook({ title: '조용한 등대지기' })],
      })
    }),
  )

  return requests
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
  beforeEach(() => {
    useRecentSearchStore.setState(useRecentSearchStore.getInitialState())
    useExpandedBookStore.setState(useExpandedBookStore.getInitialState())
  })

  afterEach(() => {
    vi.useRealTimers()
    vi.restoreAllMocks()
  })

  test('검색어를 입력하고 Enter를 누르면 결과를 보여준다', async () => {
    const user = userEvent.setup()
    mockBooks(['조용한 등대지기', '해녀의 달력'])
    renderSearchPage()

    expect(screen.getByText('어떤 책을 찾으세요?')).toBeInTheDocument()

    await user.type(
      screen.getByRole('combobox', { name: '도서 검색어' }),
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

  test('결과가 없으면 0건과 안내를 보여주고 정렬은 숨긴다', async () => {
    mockBooks([])
    renderSearchPage('/?query=없는책')

    expect(
      await screen.findByText('검색된 결과가 없습니다.'),
    ).toBeInTheDocument()
    expect(screen.getByRole('status')).toHaveTextContent('총 0건')
    expect(
      screen.queryByRole('radio', { name: '최신순' }),
    ).not.toBeInTheDocument()
  })

  test('한글을 조합하는 중에 누른 Enter로는 검색하지 않는다', async () => {
    const user = userEvent.setup()
    mockBooks(['바다의 문법'])
    renderSearchPage()

    const input = screen.getByRole('combobox', { name: '도서 검색어' })

    await user.type(input, '바다')
    fireEvent.keyDown(input, { key: 'Enter', isComposing: true })
    expect(useRecentSearchStore.getState().queries).toEqual([])

    await user.keyboard('{Enter}')
    expect(useRecentSearchStore.getState().queries).toEqual(['바다'])
  })

  test('브라우저에 저장할 수 없어도 검색할 수 있다', async () => {
    const user = userEvent.setup()
    const setItem = vi
      .spyOn(Storage.prototype, 'setItem')
      .mockImplementation(() => {
        throw new DOMException('', 'QuotaExceededError')
      })

    vi.spyOn(console, 'warn').mockImplementation(() => {})
    mockBooks(['조용한 등대지기'])
    renderSearchPage()

    await user.type(
      screen.getByRole('combobox', { name: '도서 검색어' }),
      '바다{Enter}',
    )

    expect(
      await screen.findByRole('heading', { name: '조용한 등대지기' }),
    ).toBeInTheDocument()
    expect(setItem).toHaveBeenCalled()
  })

  test('검색어를 비우고 Enter를 누르면 검색 전으로 돌아간다', async () => {
    const user = userEvent.setup()
    mockBooks(['조용한 등대지기'])
    renderSearchPage('/?query=바다')

    await screen.findByRole('heading', { name: '조용한 등대지기' })

    const input = screen.getByRole('combobox', { name: '도서 검색어' })

    await user.clear(input)
    expect(
      screen.getByRole('heading', { name: '조용한 등대지기' }),
    ).toBeInTheDocument()

    await user.type(input, '{Enter}')
    expect(screen.getByText('어떤 책을 찾으세요?')).toBeInTheDocument()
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

  test('요청이 실패한 뒤 같은 검색어로 Enter를 누르면 다시 검색한다', async () => {
    const user = userEvent.setup()

    server.use(
      http.get('/api/books', () => HttpResponse.json({}, { status: 503 })),
    )
    renderSearchPage('/?query=바다')
    await screen.findByRole('alert')

    mockBooks(['바다의 문법'])
    await user.type(
      screen.getByRole('combobox', { name: '도서 검색어' }),
      '{Enter}',
    )

    expect(
      await screen.findByRole('heading', { level: 3, name: '바다의 문법' }),
    ).toBeInTheDocument()
  })

  test('다시 시도해도 풀리지 않는 오류에는 다시 시도 버튼을 보여주지 않는다', async () => {
    server.use(
      http.get('/api/books', () => HttpResponse.json({}, { status: 401 })),
    )
    renderSearchPage('/?query=바다')

    expect(await screen.findByRole('alert')).toHaveTextContent(
      '검색 서비스 설정에 문제',
    )
    expect(
      screen.queryByRole('button', { name: '다시 시도' }),
    ).not.toBeInTheDocument()
  })

  test('정렬을 바꾼 요청이 실패하면 이전 정렬로 돌아갈 수 있다', async () => {
    const user = userEvent.setup()
    mockBooks(['조용한 등대지기'])
    renderSearchPage('/?query=바다')
    await screen.findByRole('heading', { name: '조용한 등대지기' })

    server.use(
      http.get('/api/books', () => HttpResponse.json({}, { status: 429 })),
    )
    await user.click(screen.getByRole('radio', { name: '최신순' }))
    await screen.findByRole('alert')
    await user.click(screen.getByRole('radio', { name: '정확도순' }))

    expect(
      await screen.findByRole('heading', { name: '조용한 등대지기' }),
    ).toBeInTheDocument()
  })

  test('목록에는 할인가만 보여주고 상세보기를 펼치면 원가도 보여준다', async () => {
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

    expect(results.queryByText('14,900원')).not.toBeInTheDocument()
    expect(results.getByText('13,410원')).toBeInTheDocument()

    await user.click(toggle)

    expect(toggle).toHaveAttribute('aria-expanded', 'true')
    expect(results.getByText('14,900원')).toBeInTheDocument()
    expect(results.getByText('13,410원')).toBeInTheDocument()
  })

  test('책장에서 다음 책을 고르면 그 책의 가격과 구매 링크를 보여준다', async () => {
    const user = userEvent.setup()
    mockBooks(['조용한 등대지기', '해녀의 달력'])
    renderSearchPage('/?query=바다')

    const bookshelf = within(
      await screen.findByRole('region', { name: '책장' }),
    )

    await user.click(bookshelf.getByRole('button', { name: '다음 책' }))

    expect(
      bookshelf.getByRole('link', { name: /해녀의 달력 13,410원 구매하기/ }),
    ).toBeInTheDocument()
  })

  test('하트에 포커스가 있으면 책장이 넘어가도 포커스를 잃지 않는다', async () => {
    mockBooks(['조용한 등대지기', '해녀의 달력'])
    renderSearchPage('/?query=바다')

    const bookshelf = within(
      await screen.findByRole('region', { name: '책장' }),
    )

    vi.useFakeTimers()
    fireEvent.click(bookshelf.getByRole('button', { name: '자동 넘김 시작' }))

    const favoriteButton = bookshelf.getByRole('button', { name: /찜하기/ })

    act(() => favoriteButton.focus())
    fireEvent.pointerLeave(favoriteButton)
    act(() => vi.advanceTimersByTime(ROTATION_INTERVAL))
    expect(favoriteButton).toHaveAccessibleName('조용한 등대지기 찜하기')

    fireEvent.click(bookshelf.getByRole('button', { name: '다음 책' }))
    expect(favoriteButton).toHaveAccessibleName('해녀의 달력 찜하기')
    expect(favoriteButton).toHaveFocus()
  })

  test('책, 구매하기, 하트 위에 마우스가 있을 때만 자동 넘김을 멈춘다', async () => {
    mockBooks(['조용한 등대지기', '해녀의 달력'])
    renderSearchPage('/?query=바다')

    const bookshelf = within(
      await screen.findByRole('region', { name: '책장' }),
    )

    vi.useFakeTimers({ shouldAdvanceTime: true })

    const user = userEvent.setup()
    const favoriteButton = bookshelf.getByRole('button', { name: /찜하기/ })
    const passInterval = () =>
      act(() => vi.advanceTimersByTime(ROTATION_INTERVAL))

    await user.click(bookshelf.getByRole('button', { name: '자동 넘김 시작' }))

    await user.hover(bookshelf.getByAltText('조용한 등대지기 표지'))
    passInterval()
    expect(favoriteButton).toHaveAccessibleName('조용한 등대지기 찜하기')

    await user.hover(bookshelf.getByRole('link', { name: /구매하기/ }))
    passInterval()
    expect(favoriteButton).toHaveAccessibleName('조용한 등대지기 찜하기')

    await user.hover(favoriteButton)
    passInterval()
    expect(favoriteButton).toHaveAccessibleName('조용한 등대지기 찜하기')

    await user.hover(
      bookshelf.getByText('조용한 등대지기', { selector: 'strong' }),
    )
    passInterval()
    expect(favoriteButton).toHaveAccessibleName('해녀의 달력 찜하기')
  })

  test('하트의 포커스가 풀려도 마우스가 올라가 있으면 자동 넘김을 멈춘다', async () => {
    mockBooks(['조용한 등대지기', '해녀의 달력'])
    renderSearchPage('/?query=바다')

    const bookshelf = within(
      await screen.findByRole('region', { name: '책장' }),
    )

    vi.useFakeTimers({ shouldAdvanceTime: true })

    const user = userEvent.setup()
    const favoriteButton = bookshelf.getByRole('button', { name: /찜하기/ })

    await user.click(bookshelf.getByRole('button', { name: '자동 넘김 시작' }))
    await user.click(favoriteButton)
    act(() => favoriteButton.blur())
    act(() => vi.advanceTimersByTime(ROTATION_INTERVAL))

    expect(favoriteButton).toHaveAccessibleName('조용한 등대지기 찜하기')
  })

  test('정렬을 바꾸고 목록 끝에 닿으면 같은 정렬로 다음 책을 불러온다', async () => {
    const user = userEvent.setup()
    const requests: string[] = []

    vi.spyOn(globalThis, 'IntersectionObserver').mockImplementation(
      class {
        constructor(callback: IntersectionObserverCallback) {
          this.observe = () =>
            callback(
              [{ isIntersecting: true } as IntersectionObserverEntry],
              this as unknown as IntersectionObserver,
            )
        }
        observe: () => void
        disconnect() {}
      } as unknown as typeof IntersectionObserver,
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

  test('상세검색은 조건을 배지로 보여준다', async () => {
    const user = userEvent.setup()
    const requests = recordSearches()
    renderSearchPage()

    await user.click(screen.getByRole('button', { name: '상세검색' }))
    await user.click(screen.getByRole('button', { name: '검색하기' }))

    expect(screen.getByRole('alert')).toHaveTextContent(
      '검색어를 입력해 주세요.',
    )

    await user.selectOptions(
      screen.getByRole('combobox', { name: '검색 조건' }),
      '저자명',
    )
    await user.type(
      screen.getByRole('textbox', { name: '상세검색어' }),
      '문해린{Enter}',
    )

    expect(
      await screen.findByRole('heading', { name: '조용한 등대지기' }),
    ).toBeInTheDocument()
    expect(requests).toEqual(['person 문해린'])
    expect(
      screen.queryByRole('dialog', { name: '상세검색' }),
    ).not.toBeInTheDocument()

    expect(screen.getByText('저자명: 문해린')).toBeInTheDocument()
  })

  test('상세검색 중 검색어를 입력하면 배지를 숨기고, x로 글자를 지우면 다시 보여준다', async () => {
    const user = userEvent.setup()
    mockBooks(['조용한 등대지기'])
    renderSearchPage('/?query=문해린&target=person')
    await screen.findByRole('heading', { name: '조용한 등대지기' })

    await user.type(
      screen.getByRole('combobox', { name: '도서 검색어' }),
      '바다',
    )

    expect(screen.queryByText('저자명: 문해린')).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: '도서 검색어 지우기' }))

    expect(screen.getByText('저자명: 문해린')).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: '조용한 등대지기' }),
    ).toBeInTheDocument()
  })

  test('x로 배지를 지우면 결과는 유지하고, Enter를 누르면 검색 전으로 돌아간다', async () => {
    const user = userEvent.setup()
    mockBooks(['조용한 등대지기'])
    renderSearchPage('/?query=문해린&target=person')
    await screen.findByRole('heading', { name: '조용한 등대지기' })

    const input = screen.getByRole('combobox', { name: '도서 검색어' })

    await user.type(input, '{Enter}')
    expect(screen.getByText('저자명: 문해린')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: '도서 검색어 지우기' }))
    await user.type(input, '바다')
    await user.clear(input)

    expect(screen.queryByText('저자명: 문해린')).not.toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: '조용한 등대지기' }),
    ).toBeInTheDocument()

    await user.type(input, '{Enter}')
    expect(screen.getByText('어떤 책을 찾으세요?')).toBeInTheDocument()
  })

  test('x로 배지를 지운 뒤 같은 조건으로 상세검색하면 배지를 다시 보여준다', async () => {
    const user = userEvent.setup()
    mockBooks(['조용한 등대지기'])
    renderSearchPage('/?query=문해린&target=person')

    await user.click(screen.getByRole('button', { name: '도서 검색어 지우기' }))
    expect(screen.queryByText('저자명: 문해린')).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: '상세검색' }))
    await user.click(screen.getByRole('button', { name: '검색하기' }))

    expect(screen.getByText('저자명: 문해린')).toBeInTheDocument()
  })

  test('전체 검색을 하면 상세검색 조건을 초기화한다', async () => {
    const user = userEvent.setup()
    const requests = recordSearches()
    renderSearchPage('/?query=문해린&target=person')

    const input = screen.getByRole('combobox', { name: '도서 검색어' })

    await user.type(input, '바다{Enter}')
    await waitFor(() =>
      expect(requests).toEqual(['person 문해린', 'null 바다']),
    )

    await user.clear(input)
    expect(screen.queryByText('저자명: 문해린')).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: '상세검색' }))
    expect(screen.getByRole('combobox', { name: '검색 조건' })).toHaveValue(
      'title',
    )
    expect(screen.getByRole('textbox', { name: '상세검색어' })).toHaveValue('')
  })

  test('상세검색을 하면 전체 검색어를 초기화한다', async () => {
    const user = userEvent.setup()
    const requests = recordSearches()
    renderSearchPage('/?query=바다')

    await user.click(screen.getByRole('button', { name: '상세검색' }))
    await user.type(
      screen.getByRole('textbox', { name: '상세검색어' }),
      '문해린{Enter}',
    )

    await waitFor(() => expect(requests).toEqual(['null 바다', 'title 문해린']))
    expect(screen.getByRole('combobox', { name: '도서 검색어' })).toHaveValue(
      '',
    )
    expect(screen.getByText('제목: 문해린')).toBeInTheDocument()
  })

  test('같은 조건으로 다시 상세검색해도 입력하던 검색어를 비운다', async () => {
    const user = userEvent.setup()
    mockBooks(['조용한 등대지기'])
    renderSearchPage('/?query=문해린&target=person')

    await user.type(
      screen.getByRole('combobox', { name: '도서 검색어' }),
      '바다',
    )
    await user.click(screen.getByRole('button', { name: '상세검색' }))
    await user.click(screen.getByRole('button', { name: '검색하기' }))

    expect(screen.getByRole('combobox', { name: '도서 검색어' })).toHaveValue(
      '',
    )
    expect(screen.getByText('저자명: 문해린')).toBeInTheDocument()
  })

  test('최근 검색어로 다시 검색하고 기록을 지울 수 있다', async () => {
    const user = userEvent.setup()
    mockBooks(['조용한 등대지기'])
    useRecentSearchStore.setState({ queries: ['바다', '고래'] })
    renderSearchPage()

    const input = screen.getByRole('combobox', { name: '도서 검색어' })

    await user.click(input)
    await user.click(
      screen.getByRole('button', { name: '고래 검색 기록 삭제' }),
    )
    await user.click(
      within(screen.getByRole('region', { name: '최근 검색어' })).getByRole(
        'button',
        { name: '바다' },
      ),
    )

    expect(input).toHaveValue('바다')
    expect(
      await screen.findByRole('heading', { name: '조용한 등대지기' }),
    ).toBeInTheDocument()
    expect(useRecentSearchStore.getState().queries).toEqual(['바다'])
  })

  test('추천 도서를 방향키로 골라 Enter로 검색한다', async () => {
    const user = userEvent.setup()
    mockBooks(['바다의 문법', '바다 우체국'])
    renderSearchPage()

    const input = screen.getByRole('combobox', { name: '도서 검색어' })

    await user.type(input, '바다')
    await screen.findByRole('option', { name: /바다 우체국/ })
    await user.keyboard('{ArrowDown}{ArrowDown}')

    expect(screen.getByRole('option', { selected: true })).toHaveTextContent(
      '바다 우체국',
    )

    await user.keyboard('{Enter}')

    expect(input).toHaveValue('바다 우체국')
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
  })

  test('방향키로 고른 추천 도서가 보이게 목록을 스크롤한다', async () => {
    const user = userEvent.setup()
    const scrollIntoView = vi.spyOn(Element.prototype, 'scrollIntoView')

    mockBooks(['바다의 문법', '바다 우체국'])
    renderSearchPage()

    await user.type(
      screen.getByRole('combobox', { name: '도서 검색어' }),
      '바다',
    )
    await screen.findByRole('option', { name: /바다 우체국/ })
    await user.keyboard('{ArrowDown}{ArrowDown}')

    expect(scrollIntoView.mock.contexts.at(-1)).toBe(
      screen.getByRole('option', { selected: true }),
    )
  })

  test('추천은 입력이 멈춘 뒤 한 번만 요청하고, 한글 조합 중 방향키는 무시한다', async () => {
    const user = userEvent.setup()
    const requests: (string | null)[] = []

    server.use(
      http.get('/api/books', ({ request }) => {
        requests.push(new URL(request.url).searchParams.get('query'))

        return HttpResponse.json({
          meta: { total_count: 1, pageable_count: 1, is_end: true },
          documents: [createKakaoBook({ title: '바다의 문법' })],
        })
      }),
    )
    renderSearchPage()

    const input = screen.getByRole('combobox', { name: '도서 검색어' })

    await user.type(input, '바다의 문')
    const option = await screen.findByRole('option', { name: /바다의 문법/ })

    expect(requests).toEqual(['바다의 문'])

    fireEvent.keyDown(input, { key: 'ArrowDown', isComposing: true })
    expect(option).toHaveAttribute('aria-selected', 'false')

    fireEvent.keyDown(input, { key: 'ArrowDown' })
    expect(option).toHaveAttribute('aria-selected', 'true')
  })

  test('검색 결과에서 이어서 입력하면 이전 검색어의 추천은 요청하지 않는다', async () => {
    const user = userEvent.setup()
    const requests: (string | null)[] = []

    server.use(
      http.get('/api/books', ({ request }) => {
        const { searchParams } = new URL(request.url)

        if (searchParams.get('size') === '5') {
          requests.push(searchParams.get('query'))
        }

        return HttpResponse.json({
          meta: { total_count: 1, pageable_count: 1, is_end: true },
          documents: [createKakaoBook({ title: '바다의 문법' })],
        })
      }),
    )
    renderSearchPage('/?query=바다')

    await user.type(
      screen.getByRole('combobox', { name: '도서 검색어' }),
      '의 문',
    )
    await screen.findByRole('option', { name: /바다의 문법/ })

    expect(requests).toEqual(['바다의 문'])
  })

  test('첫 책이 같은 이전 검색으로 돌아가도 책장을 보여준다', async () => {
    const user = userEvent.setup()

    server.use(
      http.get('/api/books', ({ request }) => {
        const query = new URL(request.url).searchParams.get('query')
        const titles =
          query === '바다'
            ? ['바다의 문법', '바다 우체국', '바다의 달력']
            : ['바다의 문법']

        return HttpResponse.json({
          meta: {
            total_count: titles.length,
            pageable_count: titles.length,
            is_end: true,
          },
          documents: titles.map((title) =>
            createKakaoBook({ title, isbn: title.replaceAll(' ', '') }),
          ),
        })
      }),
    )
    renderSearchPage('/?query=바다의 문법')
    await screen.findByRole('region', { name: '책장' })

    const input = screen.getByRole('combobox', { name: '도서 검색어' })

    await user.clear(input)
    await user.type(input, '바다{Enter}')
    await user.click(await screen.findByRole('button', { name: '다음 책' }))
    await user.clear(input)
    await user.type(input, '바다의 문법{Enter}')

    expect(screen.getByRole('region', { name: '책장' })).toBeInTheDocument()
  })

  test('마지막 책을 보다가 정렬을 바꿔 책이 줄어도 책장을 보여준다', async () => {
    const user = userEvent.setup()

    server.use(
      http.get('/api/books', ({ request }) => {
        const sort = new URL(request.url).searchParams.get('sort')
        const isbns = sort === 'latest' ? ['1', '2', '2'] : ['1', '2', '3']

        return HttpResponse.json({
          meta: { total_count: 3, pageable_count: 3, is_end: true },
          documents: isbns.map((isbn) =>
            createKakaoBook({ title: `${isbn}번째 책`, isbn }),
          ),
        })
      }),
    )
    renderSearchPage('/?query=바다')

    await user.click(await screen.findByRole('button', { name: '이전 책' }))
    await user.click(screen.getByRole('radio', { name: '최신순' }))
    await waitFor(() =>
      expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(2),
    )

    expect(
      within(screen.getByRole('region', { name: '책장' })).getByRole('button', {
        name: '2번째 책 찜하기',
      }),
    ).toBeInTheDocument()
  })

  describe('추천을 받은 뒤 검색어를 바꾸면', () => {
    const TITLES: Record<string, string[]> = {
      바다: ['바다의 문법', '바다 우체국'],
      바다의: ['바다의 달력', '바다의 문법'],
      하늘: ['하늘 정원'],
    }

    async function renderSuggestions() {
      const user = userEvent.setup()
      let release = () => {}
      const released = new Promise<void>((resolve) => {
        release = resolve
      })

      server.use(
        http.get('/api/books', async ({ request }) => {
          const query = new URL(request.url).searchParams.get('query') ?? ''
          const titles = TITLES[query] ?? []

          if (query !== '바다') await released

          return HttpResponse.json({
            meta: {
              total_count: titles.length,
              pageable_count: titles.length,
              is_end: true,
            },
            documents: titles.map((title) =>
              createKakaoBook({ title, isbn: title.replaceAll(' ', '') }),
            ),
          })
        }),
      )
      renderSearchPage()

      const input = screen.getByRole('combobox', { name: '도서 검색어' })

      await user.type(input, '바다')
      await screen.findByRole('option', { name: /바다의 문법/ })

      return { user, input, release }
    }

    test('새 추천이 와도 고른 책을 유지한다', async () => {
      const { user, input, release } = await renderSuggestions()

      await user.type(input, '의')
      await user.keyboard('{ArrowDown}')
      release()
      await screen.findByRole('option', { name: /바다의 달력/ })

      expect(screen.getByRole('option', { selected: true })).toHaveTextContent(
        '바다의 문법',
      )
    })

    test('고른 책이 새 추천에 없으면 선택을 푼다', async () => {
      const { user, input, release } = await renderSuggestions()

      await user.type(input, '의')
      await user.keyboard('{ArrowDown}{ArrowDown}')
      release()
      await screen.findByRole('option', { name: /바다의 달력/ })

      expect(
        screen.queryByRole('option', { selected: true }),
      ).not.toBeInTheDocument()
    })

    test('이어지지 않는 검색어에는 이전 추천을 보여주지 않는다', async () => {
      const { user, input, release } = await renderSuggestions()

      await user.clear(input)
      await user.type(input, '하늘')
      expect(screen.queryByRole('option')).not.toBeInTheDocument()

      release()
      await screen.findByRole('option', { name: /하늘 정원/ })
      expect(screen.getAllByRole('option')).toHaveLength(1)
    })
  })
})
