import { getProperty } from '@/utils/getProperty'
import { isString } from '@/utils/isString'

export const SEARCH_TARGETS = ['title', 'person', 'publisher'] as const

export const MAX_QUERY_LENGTH = 100

export type SearchTarget = (typeof SEARCH_TARGETS)[number]

export interface SearchTerm {
  query: string
  target?: SearchTarget
}

export interface DetailSearchTerm extends SearchTerm {
  target: SearchTarget
}

export function findSearchTarget(value: unknown): SearchTarget | undefined {
  return SEARCH_TARGETS.find((target) => target === value)
}

export function isDetailSearchTerm(value: unknown): value is DetailSearchTerm {
  return (
    isString(getProperty(value, 'query')) &&
    findSearchTarget(getProperty(value, 'target')) !== undefined
  )
}
