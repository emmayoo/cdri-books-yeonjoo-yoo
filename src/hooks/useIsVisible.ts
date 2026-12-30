import { useEffect, useState, type RefObject } from 'react'

export function useIsVisible(ref: RefObject<HTMLElement | null>): boolean {
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    if (!ref.current) return

    const observer = new IntersectionObserver((entries) => {
      setIsVisible(entries.at(-1)?.isIntersecting ?? false)
    })

    observer.observe(ref.current)

    return () => observer.disconnect()
  }, [ref])

  return isVisible
}
