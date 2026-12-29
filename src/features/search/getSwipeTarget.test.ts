import { expect, test } from 'vitest'
import { getSwipeTarget } from './getSwipeTarget'

const RELEASE = { startPosition: 0, position: 0, velocity: 0, count: 10 }

test('천천히 밀면 한 권만 넘어가고, 조금만 밀면 제자리로 돌아온다', () => {
  expect(getSwipeTarget({ ...RELEASE, position: 0.4 })).toBe(1)
  expect(getSwipeTarget({ ...RELEASE, position: 0.2 })).toBe(0)
})

test('빠르게 밀수록 여러 권이 넘어가고, 한 바퀴를 넘지 않는다', () => {
  expect(getSwipeTarget({ ...RELEASE, velocity: 0.01 })).toBe(3)
  expect(getSwipeTarget({ ...RELEASE, velocity: -0.02 })).toBe(-7)
  expect(getSwipeTarget({ ...RELEASE, velocity: 1 })).toBe(9)
})
