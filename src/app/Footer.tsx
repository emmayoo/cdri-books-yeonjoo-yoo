import { RepositoryLink } from '@/components/RepositoryLink'
import { useLanguage } from '@/i18n/useLanguage'
import styles from './Footer.module.css'

export function Footer() {
  const { messages } = useLanguage()

  return (
    <footer className={styles.footer}>
      <p className={styles.logo}>CERTICOS BOOKS</p>
      <p className={styles.description}>{messages.navigation.dataSource}</p>
      <RepositoryLink className={styles.link} />
    </footer>
  )
}
