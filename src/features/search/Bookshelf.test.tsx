import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { expect, test } from 'vitest'
import { toBook } from '@/features/book/toBook'
import { createKakaoBook } from '@/test/createKakaoBook'
import { Bookshelf } from './Bookshelf'

test('책등 색에는 큰 표지 대신 썸네일을 쓴다', () => {
  const book = toBook(createKakaoBook())

  render(
    <MemoryRouter>
      <Bookshelf books={[book]} renderFavoriteButton={() => null} />
    </MemoryRouter>,
  )

  const cover = screen.getByAltText('미움받을 용기 표지')

  expect(cover).toHaveAttribute('src', book.coverUrl)
  expect(cover.closest('button')?.style.getPropertyValue('--cover')).toBe(
    `url("${book.thumbnailUrl}")`,
  )
})
