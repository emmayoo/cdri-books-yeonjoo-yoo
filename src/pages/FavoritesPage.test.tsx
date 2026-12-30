import { act, render, screen } from '@testing-library/react'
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

test.each(['실행 취소', '알림 닫기'])(
  '키보드로 %s 버튼을 누르면 찜했던 하트로 포커스를 돌려준다',
  async (name) => {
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

    act(() => favoriteButton.focus())
    await user.keyboard('{Enter}')
    act(() => screen.getByRole('button', { name }).focus())
    await user.keyboard('{Enter}')

    expect(screen.queryByRole('button', { name })).not.toBeInTheDocument()
    expect(favoriteButton).toHaveFocus()
  },
)

// jsdom에는 AnimationEvent가 없어 React가 webkitAnimationEnd를 기다림
const ANIMATION_END = 'webkitAnimationEnd'

test('여러 권의 해제 애니메이션이 동시에 끝나도 모두 목록에서 뺀다', () => {
  const books = ['1', '2', '3'].map((isbn) =>
    toBook(createKakaoBook({ isbn, title: `${isbn}번째 책` })),
  )

  useFavoriteStore.setState({ books })
  render(
    <MemoryRouter>
      <FavoritesPage />
    </MemoryRouter>,
  )

  const leavingItems = ['1번째 책', '2번째 책'].map((name) =>
    screen.getByRole('heading', { name }).closest('li'),
  )

  act(() => useFavoriteStore.setState({ books: books.slice(2) }))
  act(() => {
    for (const item of leavingItems) {
      item?.dispatchEvent(new Event(ANIMATION_END, { bubbles: true }))
    }
  })

  expect(
    screen
      .getAllByRole('heading', { level: 3 })
      .map((item) => item.textContent),
  ).toEqual(['3번째 책'])
})
