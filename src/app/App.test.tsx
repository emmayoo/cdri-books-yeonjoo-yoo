import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { expect, test } from 'vitest'
import { createKakaoBook } from '@/test/createKakaoBook'
import { server } from '@/test/server'
import { App } from './App'
import { router } from './router'

test('주 메뉴로 도서 검색과 내가 찜한 책 화면을 오간다', async () => {
  const user = userEvent.setup()
  render(<App />)

  const menu = within(screen.getByRole('navigation', { name: '주 메뉴' }))
  const searchLink = menu.getByRole('link', { name: /도서 검색/ })
  const favoritesLink = menu.getByRole('link', { name: /내가 찜한 책/ })

  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
    '도서 검색',
  )
  expect(searchLink).toHaveAttribute('aria-current', 'page')

  await user.click(favoritesLink)

  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
    '내가 찜한 책',
  )
  expect(favoritesLink).toHaveAttribute('aria-current', 'page')
  expect(searchLink).not.toHaveAttribute('aria-current')

  await user.click(screen.getByRole('link', { name: '책 찾으러 가기' }))

  expect(searchLink).toHaveAttribute('aria-current', 'page')
})

test('검색 메뉴를 다시 누르거나 찜 화면에 다녀와도 검색 결과와 펼친 책이 남아 있다', async () => {
  const user = userEvent.setup()
  let requestCount = 0

  server.use(
    http.get('/api/books', () => {
      requestCount += 1

      return HttpResponse.json({
        meta: { total_count: 1, pageable_count: 1, is_end: true },
        documents: [createKakaoBook({ title: '조용한 등대지기' })],
      })
    }),
  )
  await router.navigate('/?query=바다')
  render(<App />)

  const menu = within(screen.getByRole('navigation', { name: '주 메뉴' }))

  await user.click(
    await screen.findByRole('button', { name: '조용한 등대지기 상세보기' }),
  )
  await user.click(
    screen.getAllByRole('button', { name: '조용한 등대지기 찜하기' })[0],
  )
  await user.click(menu.getByRole('link', { name: /도서 검색/ }))
  expect(router.state.location.search).toContain('query=')

  await user.click(menu.getByRole('link', { name: /내가 찜한 책/ }))
  expect(
    screen.getByRole('button', { name: '조용한 등대지기 상세보기' }),
  ).toHaveAttribute('aria-expanded', 'false')

  await user.click(menu.getByRole('link', { name: /도서 검색/ }))

  expect(
    screen.getByRole('button', { name: '조용한 등대지기 상세보기' }),
  ).toHaveAttribute('aria-expanded', 'true')
  expect(requestCount).toBe(1)
})

test('없는 주소로 들어오면 안내하고 도서 검색으로 보낸다', async () => {
  const user = userEvent.setup()

  await router.navigate('/unknown')
  render(<App />)

  expect(
    screen.getByRole('heading', { level: 1, name: '찾는 페이지가 없어요' }),
  ).toBeInTheDocument()

  await user.click(screen.getByRole('link', { name: '도서 검색으로 가기' }))

  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
    '도서 검색',
  )
  expect(screen.getByRole('heading', { level: 1 })).toHaveFocus()
})

test('언어와 테마를 바꾸면 화면과 문서 설정에 반영하고 저장한다', async () => {
  const user = userEvent.setup()

  await router.navigate('/')
  render(<App />)

  await user.click(screen.getByRole('button', { name: '어두운 테마로 변경' }))
  await user.click(screen.getByRole('button', { name: 'EN, 영어로 변경' }))

  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
    'Book search',
  )
  expect(document.documentElement).toHaveAttribute('data-theme', 'dark')
  expect(document.documentElement).toHaveAttribute('lang', 'en')
  expect(localStorage.getItem('cdri-books-settings')).toContain(
    '"theme":"dark","language":"en"',
  )
})
