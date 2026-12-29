import { useEffect, useRef } from 'react'
import { isReducedMotion } from '@/utils/isReducedMotion'
import { getShelfOffset, getShelfPosition } from './getShelfPosition'
import { SWIPE_GLIDE_TIME } from './getSwipeTarget'

const SETTLED_DISTANCE = 0.002

export function useShelfGlide(count: number, currentIndex: number) {
  const booksRef = useRef<HTMLDivElement>(null)
  const positionRef = useRef<number>(null)
  const frameRef = useRef(0)

  useEffect(() => () => cancelAnimationFrame(frameRef.current), [])

  const holdBooks = () => {
    cancelAnimationFrame(frameRef.current)

    return positionRef.current ?? currentIndex
  }

  const moveBooks = (position: number) => {
    const shelf = booksRef.current

    if (!shelf) return

    positionRef.current = position
    shelf.dataset.moving = ''

    Array.from(shelf.children).forEach((book, index) => {
      const style = getShelfPosition(getShelfOffset(index, position, count))

      Object.entries(style).forEach(([name, value]) =>
        (book as HTMLElement).style.setProperty(name, String(value)),
      )
    })
  }

  const settleBooks = (index = currentIndex) => {
    if (positionRef.current === null) return

    cancelAnimationFrame(frameRef.current)
    moveBooks(index)
    positionRef.current = null
    delete booksRef.current?.dataset.moving
  }

  const glideBooks = (target: number) => {
    const distance = target - holdBooks()
    const startTime = performance.now()

    const glide = (time: number) => {
      const elapsed = Math.max(0, time - startTime)
      const remaining = distance * Math.exp(-elapsed / SWIPE_GLIDE_TIME)

      if (isReducedMotion() || Math.abs(remaining) < SETTLED_DISTANCE) {
        settleBooks(target)
        return
      }

      moveBooks(target - remaining)
      frameRef.current = requestAnimationFrame(glide)
    }

    frameRef.current = requestAnimationFrame(glide)
  }

  return {
    booksRef,
    holdBooks,
    moveBooks,
    settleBooks,
    glideBooks,
    isMoving: () => positionRef.current !== null,
  }
}
