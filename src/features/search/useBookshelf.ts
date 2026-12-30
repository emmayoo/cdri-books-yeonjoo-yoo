import { useEffect, useRef, useState, type FocusEvent } from 'react'
import { useIsVisible } from '@/hooks/useIsVisible'
import { isReducedMotion } from '@/utils/isReducedMotion'

export const ROTATION_INTERVAL = 3000

export function useBookshelf(count: number) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(() => !isReducedMotion())
  const [isHovered, setIsHovered] = useState(false)
  const [isFocused, setIsFocused] = useState(false)
  const shelfRef = useRef<HTMLDivElement>(null)
  const isVisible = useIsVisible(shelfRef)
  const isRotating =
    isPlaying && !isHovered && !isFocused && isVisible && count > 1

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
    setIsFocused(false)
  }

  return {
    shelfRef,
    currentIndex,
    isPlaying,
    isRotating,
    selectBook,
    togglePlaying,
    hoverHandlers: {
      onPointerEnter: () => setIsHovered(true),
      onPointerLeave: () => setIsHovered(false),
    },
    focusHandlers: {
      onFocus: ({ target }: FocusEvent) =>
        setIsFocused(target.matches(':focus-visible')),
      onBlur: () => setIsFocused(false),
    },
  }
}
