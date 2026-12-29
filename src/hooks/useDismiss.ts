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

    const isInside = (target: Node) => Boolean(ref.current?.contains(target))

    const handlePointerDown = (event: PointerEvent) => {
      if (!isInside(event.target as Node)) dismiss(false)
    }

    const handleFocusIn = (event: FocusEvent) => {
      const target = event.target as Node
      const isAncestor = target.contains(ref.current)

      if (!isInside(target) && !isAncestor) dismiss(false)
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !event.isComposing) dismiss(true)
    }

    document.addEventListener('pointerdown', handlePointerDown, { signal })
    document.addEventListener('focusin', handleFocusIn, { signal })
    document.addEventListener('keydown', handleKeyDown, { signal })

    return () => controller.abort()
  }, [ref, isActive])
}
