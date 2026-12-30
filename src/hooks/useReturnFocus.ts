import { useState } from 'react'

export function useReturnFocus() {
  const [opener] = useState(() => document.activeElement)

  return () => {
    if (!document.activeElement?.matches(':focus-visible')) return

    const target =
      opener?.isConnected && opener !== document.body
        ? opener
        : document.querySelector('main')

    if (target instanceof HTMLElement) target.focus()
  }
}
