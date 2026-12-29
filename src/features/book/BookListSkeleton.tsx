import styles from './BookListSkeleton.module.css'

const ITEM_IDS = ['first', 'second', 'third']

export function BookListSkeleton() {
  return (
    <div aria-hidden="true">
      {ITEM_IDS.map((id) => (
        <div key={id} className={styles.item}>
          <span className={styles.cover} />
          <span className={styles.lines}>
            <span className={styles.line} />
            <span className={styles.line} />
            <span className={styles.line} />
          </span>
        </div>
      ))}
    </div>
  )
}
