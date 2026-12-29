import type { CSSProperties } from 'react'
import styles from './Bookshelf.module.css'
import { getShelfPosition } from './getShelfPosition'

const OFFSETS = [-4, -3, -2, -1, 0, 1, 2, 3, 4]

export function BookshelfSkeleton() {
  return (
    <div aria-hidden="true" className={styles.stage}>
      <div className={styles.shelf}>
        {OFFSETS.map((offset, index) => (
          <span
            key={offset}
            className={`${styles.book} ${styles.blank}`}
            style={
              { ...getShelfPosition(offset), '--index': index } as CSSProperties
            }
          >
            <span className={styles.front} />
            <span className={styles.spine} />
            <span className={styles.pages} />
          </span>
        ))}
      </div>
    </div>
  )
}
