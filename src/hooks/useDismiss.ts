import { useEffect, useEffectEvent, type RefObject } from 'react'

export function useDismiss(
  ref: RefObject<HTMLElement | null>,
  isActive: boolean,
  onDismiss: (isEscape: boolean) => void,
) {
  const dismiss = useEffectEvent(onDismiss)

  useEffect(() => {
    if (!isActive) return

    const controller = new AbortController()
    const { signal } = controller

    const handleOutside = ({ target }: Event) => {
      if (target instanceof Node && ref.current?.contains(target)) return

      dismiss(false)
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !event.isComposing) dismiss(true)
    }

    document.addEventListener('pointerdown', handleOutside, { signal })
    document.addEventListener('focusin', handleOutside, { signal })
    document.addEventListener('keydown', handleKeyDown, { signal })

    return () => controller.abort()
  }, [ref, isActive])
}
