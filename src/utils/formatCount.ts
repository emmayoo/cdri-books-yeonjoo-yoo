const countFormatter = new Intl.NumberFormat('ko-KR')

export function formatCount(count: number): string {
  return countFormatter.format(count)
}
