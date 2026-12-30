import emptyBook from '@/assets/empty-book.svg'
import styles from './EmptyMessage.module.css'

interface EmptyMessageProps {
  title: string
  description?: string
}

export function EmptyMessage({ title, description }: EmptyMessageProps) {
  return (
    <div className={styles.message}>
      <img src={emptyBook} alt="" width={80} height={80} />
      <p className={description ? styles.title : styles.text}>{title}</p>
      {description && <p className={styles.description}>{description}</p>}
    </div>
  )
}
