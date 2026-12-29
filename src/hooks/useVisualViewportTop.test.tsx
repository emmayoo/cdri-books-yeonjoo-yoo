import { act, render, screen } from '@testing-library/react'
import { useRef } from 'react'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { useVisualViewportTop } from './useVisualViewportTop'

function Bar() {
  const ref = useRef<HTMLDivElement>(null)

  useVisualViewportTop(ref)

  return <div ref={ref} data-testid="bar" />
}

function getTop() {
  return screen.getByTestId('bar').style.getPropertyValue('--viewport-top')
}

let viewport: EventTarget & { offsetTop: number; scale: number }

function scrollViewport(offsetTop: number, scale = 1) {
  Object.assign(viewport, { offsetTop, scale })
  act(() => viewport.dispatchEvent(new Event('scroll')))
}

beforeEach(() => {
  viewport = Object.assign(new EventTarget(), { offsetTop: 0, scale: 1 })
  vi.stubGlobal('visualViewport', viewport)
})

afterEach(() => vi.unstubAllGlobals())

test('키보드 때문에 보이는 영역이 밀린 만큼 위치를 알려준다', () => {
  render(<Bar />)

  scrollViewport(330)
  expect(getTop()).toBe('330px')

  scrollViewport(0)
  expect(getTop()).toBe('0px')
})

test('화면을 확대해서 밀린 것은 따라가지 않는다', () => {
  render(<Bar />)

  scrollViewport(200, 2)
  expect(getTop()).toBe('0px')
})
