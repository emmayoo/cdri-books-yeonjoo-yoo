export const SWIPE_GLIDE_TIME = 325

const SWIPE_LEAN = 0.2

interface SwipeRelease {
  startPosition: number
  position: number
  velocity: number
  count: number
}

export function getSwipeTarget({
  startPosition,
  position,
  velocity,
  count,
}: SwipeRelease): number {
  const maxGlide = count - 1
  const glide = velocity * SWIPE_GLIDE_TIME
  const target = position + Math.max(-maxGlide, Math.min(glide, maxGlide))

  return Math.round(target + Math.sign(target - startPosition) * SWIPE_LEAN)
}
