import type { Location } from 'react-router'

export function getScrollKey({ key, state }: Location<unknown>): string {
  const hasScrollKey =
    typeof state === 'object' &&
    state !== null &&
    'scrollKey' in state &&
    typeof state.scrollKey === 'string'

  return hasScrollKey ? (state.scrollKey as string) : key
}
