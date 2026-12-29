import { useEffect, type RefObject } from 'react'

/**
 * iOS는 키보드가 열리면 보이는 영역만 줄여서 페이지 위로 밀기 때문에
 * sticky 요소가 화면 밖으로 나감. 밀린 거리를 --viewport-top으로 전달
 */
export function useVisualViewportTop(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const viewport = window.visualViewport

    if (!viewport) return

    const controller = new AbortController()
    const { signal } = controller

    const update = () => {
      const isZoomed = viewport.scale > 1
      const top = isZoomed ? 0 : Math.max(0, viewport.offsetTop)

      ref.current?.style.setProperty('--viewport-top', `${top}px`)
    }

    update()
    viewport.addEventListener('scroll', update, { signal })
    viewport.addEventListener('resize', update, { signal })

    return () => controller.abort()
  }, [ref])
}
