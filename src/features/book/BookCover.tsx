import { useState } from 'react'
import { useLanguage } from '@/i18n/useLanguage'
import styles from './BookCover.module.css'

interface BookCoverProps {
  title: string
  url: string | null
  isPriority?: boolean
}

export function BookCover({ title, url, isPriority = false }: BookCoverProps) {
  const { messages } = useLanguage()
  const [failedUrl, setFailedUrl] = useState<string | null>(null)

  if (!url || url === failedUrl) {
    return <span className={`${styles.cover} ${styles.fallback}`}>{title}</span>
  }

  return (
    <img
      className={styles.cover}
      src={url}
      alt={messages.book.cover(title)}
      width={120}
      height={174}
      loading={isPriority ? 'eager' : 'lazy'}
      fetchPriority={isPriority ? 'high' : 'auto'}
      onError={() => setFailedUrl(url)}
    />
  )
}
