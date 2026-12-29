import type { ReactNode } from 'react'
import { ShelfArt } from './ShelfArt'
import styles from './StateMessage.module.css'

interface StateMessageProps {
  kind: 'idle' | 'empty' | 'error'
  title: string
  description: ReactNode
  children?: ReactNode
}

export function StateMessage({
  kind,
  title,
  description,
  children,
}: StateMessageProps) {
  return (
    <>
      <ShelfArt kind={kind} />
      <section
        className={styles.message}
        role={kind === 'error' ? 'alert' : undefined}
      >
        <h2 className={styles.title}>{title}</h2>
        <p className={styles.description}>{description}</p>
        {children && <div className={styles.actions}>{children}</div>}
      </section>
    </>
  )
}
