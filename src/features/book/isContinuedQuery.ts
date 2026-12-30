/**
 * 이전 검색어에 이어서 입력했는지 확인.
 * 한글은 조합 중에 마지막 글자가 바뀌므로(바다 → 바당 → 바다으) 마지막 글자는 비교하지 않음
 */
export function isContinuedQuery(
  query: string,
  previousQuery: string,
): boolean {
  return query.startsWith(previousQuery.slice(0, -1))
}
