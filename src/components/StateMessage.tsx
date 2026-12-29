import type { ReactNode } from 'react'
import { ShelfArt } from './ShelfArt'
import styles from './StateMessage.module.css'

interface StateMessageProps {
  kind: 'idle' | 'empty' | 'error' | 'notFound'
  title: string
  headingLevel?: 1 | 2
  description: ReactNode
  children?: ReactNode
}

export function StateMessage({
  kind,
  title,
  headingLevel = 2,
  description,
  children,
}: StateMessageProps) {
  const Heading = headingLevel === 1 ? 'h1' : 'h2'

  return (
    <>
      <ShelfArt kind={kind} />
      <section
        className={styles.message}
        role={kind === 'error' ? 'alert' : undefined}
      >
        <Heading className={styles.title}>{title}</Heading>
        <p className={styles.description}>{description}</p>
        {children && <div className={styles.actions}>{children}</div>}
      </section>
    </>
  )
}
