import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { beforeEach, expect, test } from 'vitest'
import { toBook } from '@/features/book/toBook'
import { FavoriteToast } from '@/features/favorites/FavoriteToast'
import { useFavoriteStore } from '@/features/favorites/useFavoriteStore'
import { createKakaoBook } from '@/test/createKakaoBook'
import { FavoritesPage } from './FavoritesPage'

beforeEach(() => {
  useFavoriteStore.setState(useFavoriteStore.getInitialState())
})

test('찜을 해제하면 목록이 비고 실행 취소로 되돌린다', async () => {
  const user = userEvent.setup()

  useFavoriteStore.setState({
    books: [toBook(createKakaoBook({ title: '조용한 등대지기' }))],
  })
  render(
    <MemoryRouter>
      <FavoritesPage />
      <FavoriteToast />
    </MemoryRouter>,
  )

  const favoriteButton = screen.getByRole('button', {
    name: '조용한 등대지기 찜하기',
  })

  expect(favoriteButton).toHaveAttribute('aria-pressed', 'true')

  await user.click(favoriteButton)

  expect(screen.getByText('찜한 책이 없습니다.')).toBeInTheDocument()

  await user.click(screen.getByRole('button', { name: '실행 취소' }))

  expect(favoriteButton).toHaveAttribute('aria-pressed', 'true')
  expect(screen.queryByText('찜한 책이 없습니다.')).not.toBeInTheDocument()
})
