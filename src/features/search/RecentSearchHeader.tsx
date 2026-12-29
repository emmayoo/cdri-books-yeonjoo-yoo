import styles from './RecentSearchHeader.module.css'

interface RecentSearchHeaderProps {
  title: string
  onClear: () => void
}

export function RecentSearchHeader({
  title,
  onClear,
}: RecentSearchHeaderProps) {
  return (
    <div className={styles.header}>
      <p className={styles.title}>{title}</p>
      <button
        type="button"
        className={styles.clear}
        aria-label={`${title} 전체 지우기`}
        onClick={onClear}
      >
        전체 지우기
      </button>
    </div>
  )
}
