import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test } from 'vitest'
import { App } from './App'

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
