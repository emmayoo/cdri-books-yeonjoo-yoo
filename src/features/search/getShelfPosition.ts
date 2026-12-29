import type { CSSProperties } from 'react'

export function getShelfIndex(position: number, count: number): number {
  return ((position % count) + count) % count
}

export function getShelfOffset(
  index: number,
  position: number,
  count: number,
): number {
  const offset = getShelfIndex(index - position, count)

  return offset > count / 2 ? offset - count : offset
}

export function getShelfPosition(offset: number): CSSProperties {
  return {
    '--direction': Math.max(-1, Math.min(offset, 1)),
    '--distance': Math.abs(offset),
  } as CSSProperties
}
