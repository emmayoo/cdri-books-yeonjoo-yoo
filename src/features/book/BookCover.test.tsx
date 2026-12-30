import { fireEvent, render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { BookCover } from './BookCover'

const COVER_URL = 'https://example.com/cover.jpg'
const THUMBNAIL_URL = 'https://example.com/thumbnail.jpg'

test('표지를 불러오지 못하면 썸네일을, 썸네일도 실패하면 제목을 보여준다', () => {
  render(
    <BookCover
      title="미움받을 용기"
      url={COVER_URL}
      fallbackUrl={THUMBNAIL_URL}
    />,
  )
  expect(screen.getByRole('img')).toHaveAttribute('src', COVER_URL)

  fireEvent.error(screen.getByRole('img'))
  expect(screen.getByRole('img')).toHaveAttribute('src', THUMBNAIL_URL)

  fireEvent.error(screen.getByRole('img'))
  expect(screen.queryByRole('img')).not.toBeInTheDocument()
  expect(screen.getByText('미움받을 용기')).toBeInTheDocument()
})

test.each([
  { isPriority: true, priority: 'high' },
  { isPriority: false, priority: 'low' },
])(
  'isPriority: $isPriority - $priority 우선순위로 불러온다',
  ({ isPriority, priority }) => {
    render(
      <BookCover
        title="미움받을 용기"
        url={COVER_URL}
        isPriority={isPriority}
      />,
    )

    expect(screen.getByRole('img')).toHaveAttribute('fetchpriority', priority)
  },
)
