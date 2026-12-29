import type { CSSProperties } from 'react'

export function getShelfOffset(
  index: number,
  currentIndex: number,
  count: number,
): number {
  const offset = (index - currentIndex + count) % count

  return offset > count / 2 ? offset - count : offset
}

export function getShelfPosition(offset: number): CSSProperties {
  return {
    '--direction': Math.sign(offset),
    '--distance': Math.abs(offset),
  } as CSSProperties
}
