import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { expect, test } from 'vitest'
import { createKakaoBook } from '@/test/createKakaoBook'
import { BookListItem } from './BookListItem'
import { toBook } from './toBook'

test('읽을 수 없는 책 정보는 -로 표시한다', () => {
  const brokenInfo: object = {
    isbn: undefined,
    authors: null,
    datetime: 'unknown',
    price: null,
  }
  const book = toBook({ ...createKakaoBook(), ...brokenInfo })

  render(
    <MemoryRouter>
      <BookListItem listId="search" book={book} favoriteButton={null} />
    </MemoryRouter>,
  )

  expect(
    screen.getByRole('heading', { name: '미움받을 용기' }),
  ).toBeInTheDocument()
  expect(screen.getAllByText('-')).toHaveLength(3)
})
