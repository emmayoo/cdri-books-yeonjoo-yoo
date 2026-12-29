export const SEARCH_TARGETS = ['title', 'person', 'publisher'] as const

export type SearchTarget = (typeof SEARCH_TARGETS)[number]

export interface SearchTerm {
  query: string
  target?: SearchTarget
}

export interface DetailSearchTerm extends SearchTerm {
  target: SearchTarget
}

export function findSearchTarget(
  value: string | null,
): SearchTarget | undefined {
  return SEARCH_TARGETS.find((target) => target === value)
}
