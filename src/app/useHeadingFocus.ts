import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router'

export function useHeadingFocus() {
  const { pathname } = useLocation()
  const mainRef = useRef<HTMLElement>(null)
  const previousPathname = useRef(pathname)

  useEffect(() => {
    if (pathname === previousPathname.current) return

    previousPathname.current = pathname

    const heading = mainRef.current?.querySelector('h1')

    if (!heading) return

    heading.tabIndex = -1
    heading.focus({ preventScroll: true })
  }, [pathname])

  return mainRef
}
