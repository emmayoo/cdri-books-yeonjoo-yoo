import { fireEvent, render, screen } from '@testing-library/react'
import { useRef } from 'react'
import { expect, test, vi } from 'vitest'
import { useDismiss } from './useDismiss'

function Panel({ onDismiss }: { onDismiss: () => void }) {
  const ref = useRef<HTMLDivElement>(null)

  useDismiss(ref, true, onDismiss)

  return <div ref={ref}>창</div>
}

test('바깥 요소가 포커스를 받아도 창을 감싼 요소면 닫지 않는다', () => {
  const handleDismiss = vi.fn()

  render(
    <>
      <main tabIndex={-1}>
        <Panel onDismiss={handleDismiss} />
      </main>
      <button type="button">다른 버튼</button>
    </>,
  )

  fireEvent.focusIn(screen.getByRole('main'))
  expect(handleDismiss).not.toHaveBeenCalled()

  fireEvent.focusIn(screen.getByRole('button'))
  expect(handleDismiss).toHaveBeenCalledTimes(1)

  fireEvent.pointerDown(screen.getByRole('main'))
  expect(handleDismiss).toHaveBeenCalledTimes(2)
})
