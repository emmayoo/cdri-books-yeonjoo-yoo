import type { ReactNode } from 'react'
import { FallingBooks } from './FallingBooks'
import styles from './StateMessage.module.css'

interface StateMessageProps {
  kind: 'idle' | 'error' | 'notFound'
  title: string
  headingLevel?: 1 | 2
  description: string
  art?: ReactNode
  children?: ReactNode
}

export function StateMessage({
  kind,
  title,
  headingLevel = 2,
  description,
  art = <FallingBooks />,
  children,
}: StateMessageProps) {
  const Heading = headingLevel === 1 ? 'h1' : 'h2'

  return (
    <>
      <section
        className={`${styles.message} ${kind === 'idle' ? styles.idle : ''}`}
        role={kind === 'error' ? 'alert' : undefined}
      >
        <Heading className={styles.title}>{title}</Heading>
        <p className={styles.description}>{description}</p>
        {children && <div className={styles.actions}>{children}</div>}
      </section>
      <div className={styles.art}>{art}</div>
    </>
  )
}
