import { useSyncExternalStore } from 'react'

const SCROLLED_OFFSET = 50

function subscribe(onChange: () => void) {
  window.addEventListener('scroll', onChange, { passive: true })

  return () => window.removeEventListener('scroll', onChange)
}

export function useIsScrolled(): boolean {
  return useSyncExternalStore(subscribe, () => window.scrollY > SCROLLED_OFFSET)
}
