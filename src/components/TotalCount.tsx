import { useLanguage } from '@/i18n/useLanguage'
import { formatCount } from '@/utils/formatCount'
import styles from './TotalCount.module.css'

interface TotalCountProps {
  label: string
  count: number
}

export function TotalCount({ label, count }: TotalCountProps) {
  const { messages } = useLanguage()

  return (
    <span className={styles.total}>
      {label}
      <span className={styles.count}>
        {messages.common.totalPrefix}
        <span className={styles.number}>{formatCount(count)}</span>
        {messages.common.totalSuffix}
      </span>
    </span>
  )
}
