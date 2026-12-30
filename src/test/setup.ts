import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterAll, afterEach, beforeAll, vi } from 'vitest'
import { server } from './server'

Element.prototype.scrollIntoView = vi.fn()

vi.stubGlobal('scrollTo', vi.fn())
vi.stubGlobal(
  'matchMedia',
  vi.fn((query: string) => ({
    matches: !query.includes('dark'),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  })),
)

vi.stubGlobal(
  'IntersectionObserver',
  class {
    observe() {}
    disconnect() {}
  },
)

beforeAll(() => server.listen({ onUnhandledFrame: 'error' }))

afterEach(() => {
  cleanup()
  server.resetHandlers()
})

afterAll(() => server.close())
