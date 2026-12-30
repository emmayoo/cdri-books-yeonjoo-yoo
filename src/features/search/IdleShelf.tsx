import type { CSSProperties } from 'react'
import { ILLUSTRATED_COVERS } from '@/components/illustratedCovers'
import styles from './Bookshelf.module.css'
import { getShelfPosition } from './getShelfPosition'

const { sunset, harbor, mountain, moon, lighthouse, whale } = ILLUSTRATED_COVERS

const BOOKS = [
  { offset: -4, cover: sunset },
  { offset: -3, cover: harbor },
  { offset: -2, cover: mountain },
  { offset: -1, cover: moon },
  { offset: 0, cover: lighthouse },
  { offset: 1, cover: whale },
  { offset: 2, cover: sunset },
  { offset: 3, cover: harbor },
  { offset: 4, cover: mountain },
]

export function IdleShelf() {
  return (
    <div aria-hidden="true" className={`${styles.stage} ${styles.idle}`}>
      <div className={styles.shelf}>
        {BOOKS.map(({ offset, cover }) => (
          <span
            key={offset}
            className={`${styles.book} ${styles.illustrated}`}
            style={
              {
                ...getShelfPosition(offset),
                '--cover-color': cover.color,
              } as CSSProperties
            }
          >
            <span className={styles.front}>
              <img src={cover.url} alt="" />
            </span>
            <span className={styles.spine} />
            <span className={styles.pages} />
          </span>
        ))}
      </div>
    </div>
  )
}
