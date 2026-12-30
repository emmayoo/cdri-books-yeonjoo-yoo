import { act, render, screen } from '@testing-library/react'
import { useRef } from 'react'
import { afterEach, expect, test, vi } from 'vitest'
import { useIsVisible } from './useIsVisible'

function Panel() {
  const ref = useRef<HTMLDivElement>(null)
  const isVisible = useIsVisible(ref)

  return <div ref={ref}>{isVisible ? '보임' : '안 보임'}</div>
}

afterEach(() => {
  vi.restoreAllMocks()
})

test('변화가 한꺼번에 전달되면 마지막 상태를 따른다', () => {
  let notify = (_entries: IntersectionObserverEntry[]) => {}

  vi.spyOn(globalThis, 'IntersectionObserver').mockImplementation(
    class {
      constructor(callback: IntersectionObserverCallback) {
        notify = (entries) =>
          callback(entries, this as unknown as IntersectionObserver)
      }
      observe() {}
      disconnect() {}
    } as unknown as typeof IntersectionObserver,
  )
  render(<Panel />)

  const changeVisibility = (...states: boolean[]) =>
    act(() =>
      notify(
        states.map(
          (isIntersecting) => ({ isIntersecting }) as IntersectionObserverEntry,
        ),
      ),
    )

  changeVisibility(true, false)
  expect(screen.getByText('안 보임')).toBeInTheDocument()

  changeVisibility(false, true)
  expect(screen.getByText('보임')).toBeInTheDocument()
})
