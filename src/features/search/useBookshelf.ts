import { useEffect, useRef, useState } from 'react'
import { useIsVisible } from '@/hooks/useIsVisible'

export const ROTATION_INTERVAL = 3000

function isReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function useBookshelf(count: number) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(() => !isReducedMotion())
  const [isHeld, setIsHeld] = useState(false)
  const shelfRef = useRef<HTMLDivElement>(null)
  const isVisible = useIsVisible(shelfRef)
  const isRotating = isPlaying && !isHeld && isVisible && count > 1

  useEffect(() => {
    if (!isRotating) return

    const timer = setTimeout(
      () => setCurrentIndex((currentIndex + 1) % count),
      ROTATION_INTERVAL,
    )

    return () => clearTimeout(timer)
  }, [isRotating, currentIndex, count])

  const selectBook = (index: number) => {
    setIsPlaying(false)
    setCurrentIndex((index + count) % count)
  }

  const togglePlaying = () => {
    setIsPlaying(!isPlaying)
    setIsHeld(false)
  }

  return {
    shelfRef,
    currentIndex,
    isPlaying,
    isRotating,
    selectBook,
    togglePlaying,
    holdRotation: () => setIsHeld(true),
    releaseRotation: () => setIsHeld(false),
  }
}
