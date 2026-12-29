import { useRef, type TouchEvent } from 'react'
import { getShelfIndex } from './getShelfPosition'
import { getSwipeTarget } from './getSwipeTarget'
import { useShelfGlide } from './useShelfGlide'

const MIN_GLIDE_COUNT = 9
const DRAG_THRESHOLD = 8
const STEP_DISTANCE = 40
const VELOCITY_WINDOW = 100
const BOOK_GAP_RATIO = 0.5

interface TouchPoint {
  x: number
  time: number
}

interface Swipe {
  startX: number
  startY: number
  startPosition: number
  isDragging: boolean
  points: TouchPoint[]
}

interface ShelfSwipeOptions {
  count: number
  currentIndex: number
  onSwipe: (index: number) => void
}

function getVelocity(points: TouchPoint[]): number {
  const first = points[0]
  const last = points.at(-1)

  if (!first || !last || first.time === last.time) return 0

  return (last.x - first.x) / (last.time - first.time)
}

export function useShelfSwipe({
  count,
  currentIndex,
  onSwipe,
}: ShelfSwipeOptions) {
  const { booksRef, holdBooks, moveBooks, settleBooks, glideBooks, isMoving } =
    useShelfGlide(count, currentIndex)
  const swipeRef = useRef<Swipe>(null)
  const canGlide = count >= MIN_GLIDE_COUNT

  const getBookGap = () =>
    (booksRef.current?.clientHeight || 1) * BOOK_GAP_RATIO

  const releaseBooks = (startPosition: number, velocity: number) => {
    const target = getSwipeTarget({
      startPosition,
      position: holdBooks(),
      velocity,
      count,
    })

    glideBooks(target)
    onSwipe(getShelfIndex(target, count))
  }

  const handleTouchStart = (event: TouchEvent) => {
    const touch = event.changedTouches[0]

    if (!touch || count < 2 || event.touches.length > 1) return

    swipeRef.current = {
      startX: touch.clientX,
      startY: touch.clientY,
      startPosition: holdBooks(),
      isDragging: false,
      points: [],
    }
  }

  const handleTouchMove = (event: TouchEvent) => {
    const swipe = swipeRef.current
    const touch = event.changedTouches[0]

    if (!swipe || !touch) return

    if (!swipe.isDragging) {
      const distanceX = Math.abs(touch.clientX - swipe.startX)
      const distanceY = Math.abs(touch.clientY - swipe.startY)

      if (Math.max(distanceX, distanceY) < DRAG_THRESHOLD) return

      if (distanceY > distanceX) {
        handleTouchCancel()
        return
      }

      swipe.isDragging = true
      if (canGlide) swipe.startX = touch.clientX
    }

    swipe.points.push({ x: touch.clientX, time: event.timeStamp })

    if (canGlide) {
      const distance = (touch.clientX - swipe.startX) / getBookGap()

      moveBooks(swipe.startPosition - distance)
    }
  }

  const handleTouchEnd = (event: TouchEvent) => {
    const swipe = swipeRef.current
    const touch = event.changedTouches[0]

    swipeRef.current = null

    if (!swipe || !touch || (!swipe.isDragging && !isMoving())) return

    if (event.cancelable) event.preventDefault()

    if (canGlide) {
      const points = swipe.points.filter(
        ({ time }) => event.timeStamp - time < VELOCITY_WINDOW,
      )

      releaseBooks(swipe.startPosition, -getVelocity(points) / getBookGap())
      return
    }

    const distance = touch.clientX - swipe.startX

    if (Math.abs(distance) >= STEP_DISTANCE) {
      onSwipe(getShelfIndex(currentIndex - Math.sign(distance), count))
    }
  }

  const handleTouchCancel = () => {
    swipeRef.current = null

    if (isMoving()) releaseBooks(holdBooks(), 0)
  }

  return {
    booksRef,
    settleBooks,
    swipeHandlers: {
      onTouchStart: handleTouchStart,
      onTouchMove: handleTouchMove,
      onTouchEnd: handleTouchEnd,
      onTouchCancel: handleTouchCancel,
    },
  }
}
