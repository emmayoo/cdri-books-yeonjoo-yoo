import { useState } from 'react'
import { useLanguage } from '@/i18n/useLanguage'
import styles from './BookCover.module.css'

interface BookCoverProps {
  title: string
  url: string | null
  fallbackUrl?: string | null
  isPriority?: boolean
}

export function BookCover({
  title,
  url,
  fallbackUrl = null,
  isPriority = false,
}: BookCoverProps) {
  const { messages } = useLanguage()
  const [failedUrls, setFailedUrls] = useState<string[]>([])
  const imageUrl = [url, fallbackUrl].find(
    (candidate) => candidate && !failedUrls.includes(candidate),
  )

  if (!imageUrl) {
    return <span className={`${styles.cover} ${styles.fallback}`}>{title}</span>
  }

  return (
    <img
      className={styles.cover}
      src={imageUrl}
      alt={messages.book.cover(title)}
      width={120}
      height={174}
      loading={isPriority ? 'eager' : 'lazy'}
      fetchPriority={isPriority ? 'high' : 'low'}
      onError={() => setFailedUrls((urls) => [...urls, imageUrl])}
    />
  )
}
