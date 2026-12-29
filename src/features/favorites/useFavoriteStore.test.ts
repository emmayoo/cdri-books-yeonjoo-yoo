import { beforeEach, describe, expect, test } from 'vitest'
import { toBook } from '@/features/book/toBook'
import type { Book } from '@/features/book/types'
import { createKakaoBook } from '@/test/createKakaoBook'
import { useFavoriteStore } from './useFavoriteStore'

const [firstBook, secondBook, thirdBook] = ['1', '2', '3'].map((isbn) =>
  toBook(createKakaoBook({ isbn })),
) as [Book, Book, Book]

function getBookIds() {
  return useFavoriteStore.getState().books.map(({ id }) => id)
}

describe('useFavoriteStore', () => {
  beforeEach(() => {
    useFavoriteStore.setState(useFavoriteStore.getInitialState())
  })

  test('최근에 찜한 책을 맨 앞에 두고 다시 누르면 뺀다', () => {
    const { toggleFavorite } = useFavoriteStore.getState()

    toggleFavorite(firstBook)
    toggleFavorite(secondBook)
    expect(getBookIds()).toEqual(['2', '1'])

    toggleFavorite(secondBook)
    expect(getBookIds()).toEqual(['1'])
  })

  test('연달아 뺀 책은 실행 취소 한 번으로 원래 순서대로 되돌린다', () => {
    const { toggleFavorite, clearLastChange, undoLastChange } =
      useFavoriteStore.getState()

    for (const book of [firstBook, secondBook, thirdBook]) toggleFavorite(book)

    clearLastChange()
    toggleFavorite(secondBook)
    toggleFavorite(firstBook)
    expect(useFavoriteStore.getState().lastChange?.count).toBe(2)

    undoLastChange()
    expect(getBookIds()).toEqual(['3', '2', '1'])
  })

  test('저장된 값이 깨져 있으면 읽을 수 있는 책만 불러온다', async () => {
    localStorage.setItem(
      'cdri-books-favorites',
      JSON.stringify({
        state: {
          books: [
            firstBook,
            { id: '2' },
            { ...thirdBook, publishedDate: 'unknown' },
            null,
          ],
        },
      }),
    )
    await useFavoriteStore.persist.rehydrate()

    expect(getBookIds()).toEqual(['1'])
  })

  test('다른 탭에서 찜한 책을 덮어쓰지 않는다', () => {
    const { toggleFavorite } = useFavoriteStore.getState()
    const newValue = JSON.stringify({
      state: { books: [secondBook, firstBook] },
      version: 0,
    })

    toggleFavorite(firstBook)
    localStorage.setItem('cdri-books-favorites', newValue)
    window.dispatchEvent(
      new StorageEvent('storage', { key: 'cdri-books-favorites', newValue }),
    )
    expect(useFavoriteStore.getState().lastChange).toBeNull()

    toggleFavorite(thirdBook)
    expect(getBookIds()).toEqual(['3', '2', '1'])
  })
})
