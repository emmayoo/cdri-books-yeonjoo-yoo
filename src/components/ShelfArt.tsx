import type { CSSProperties } from 'react'
import { SearchIcon } from './icons'
import styles from './ShelfArt.module.css'

type ShelfItem =
  'waving' | 'dropping' | 'standing' | 'leaning' | 'fallen' | 'slot'

interface ShelfArtProps {
  kind: 'idle' | 'empty' | 'error' | 'notFound'
}

const COLLAPSED_ITEMS: ShelfItem[] = [
  ...Array<ShelfItem>(4).fill('standing'),
  ...Array<ShelfItem>(3).fill('leaning'),
  'fallen',
]

const SHELF_ITEMS: Record<ShelfArtProps['kind'], ShelfItem[]> = {
  idle: Array<ShelfItem>(9).fill('waving'),
  empty: [
    ...Array<ShelfItem>(4).fill('dropping'),
    'slot',
    ...Array<ShelfItem>(4).fill('dropping'),
  ],
  error: COLLAPSED_ITEMS,
  notFound: COLLAPSED_ITEMS,
}

export function ShelfArt({ kind }: ShelfArtProps) {
  const items = SHELF_ITEMS[kind]

  return (
    <div aria-hidden="true" className={styles.shelf}>
      {items.map((item, index) => {
        const style = { '--index': index } as CSSProperties
        const key = `${item}-${index}`

        if (item === 'slot') {
          return (
            <span key={key} className={styles.slot}>
              <SearchIcon size={52} />
            </span>
          )
        }

        return (
          <span
            key={key}
            className={`${styles.book} ${styles[item] ?? ''}`}
            style={style}
          />
        )
      })}
    </div>
  )
}
