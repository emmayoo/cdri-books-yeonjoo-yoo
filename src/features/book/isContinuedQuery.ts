export function isContinuedQuery(
  query: string,
  previousQuery: string,
): boolean {
  const comparedQuery = previousQuery.slice(0, -1)

  return comparedQuery !== '' && query.startsWith(comparedQuery)
}
