import { useEffect, useEffectEvent, useRef } from 'react'

const PRELOAD_MARGIN = '600px'

interface InfiniteScrollTriggerProps {
  onReach: () => void
}

export function InfiniteScrollTrigger({ onReach }: InfiniteScrollTriggerProps) {
  const triggerRef = useRef<HTMLDivElement>(null)
  const handleReach = useEffectEvent(onReach)

  useEffect(() => {
    if (!triggerRef.current) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) handleReach()
      },
      { rootMargin: PRELOAD_MARGIN },
    )

    observer.observe(triggerRef.current)

    return () => observer.disconnect()
  }, [])

  return <div ref={triggerRef} aria-hidden="true" />
}
