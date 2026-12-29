export const SEARCH_TARGETS = [
  { value: 'title', label: '제목' },
  { value: 'person', label: '저자명' },
  { value: 'publisher', label: '출판사' },
] as const

export type SearchTarget = (typeof SEARCH_TARGETS)[number]['value']

export interface SearchTerm {
  query: string
  target?: SearchTarget
}

export interface DetailSearchTerm extends SearchTerm {
  target: SearchTarget
}

export function findSearchTarget(value: string | null) {
  return SEARCH_TARGETS.find((target) => target.value === value)
}
