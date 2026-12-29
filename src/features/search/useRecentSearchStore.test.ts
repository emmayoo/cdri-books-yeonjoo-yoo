import { beforeEach, describe, expect, test } from 'vitest'
import { useRecentSearchStore } from './useRecentSearchStore'

describe('useRecentSearchStore', () => {
  beforeEach(() => {
    useRecentSearchStore.setState(useRecentSearchStore.getInitialState())
  })

  test('다시 검색한 검색어는 맨 앞으로 옮기고 8개까지만 저장한다', () => {
    const { saveSearch } = useRecentSearchStore.getState()

    for (let number = 1; number <= 9; number += 1) {
      saveSearch({ query: `검색어 ${number}` })
    }
    saveSearch({ query: '검색어 5' })

    const { queries } = useRecentSearchStore.getState()

    expect(queries).toHaveLength(8)
    expect(queries.slice(0, 2)).toEqual(['검색어 5', '검색어 9'])
    expect(queries).not.toContain('검색어 1')
  })

  test('상세검색은 조건까지 같을 때만 같은 기록으로 본다', () => {
    const { saveSearch, removeDetail } = useRecentSearchStore.getState()

    saveSearch({ query: '바다', target: 'title' })
    saveSearch({ query: '바다', target: 'publisher' })
    saveSearch({ query: '바다', target: 'title' })
    removeDetail({ query: '바다', target: 'publisher' })

    expect(useRecentSearchStore.getState()).toMatchObject({
      queries: [],
      details: [{ query: '바다', target: 'title' }],
    })
  })
})
