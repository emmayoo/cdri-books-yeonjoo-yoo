import { useLanguage } from '@/i18n/useLanguage'

const REPOSITORY_URL = 'https://github.com/emmayoo/cdri-books-yeonjoo-yoo'

interface RepositoryLinkProps {
  className: string
}

export function RepositoryLink({ className }: RepositoryLinkProps) {
  const { messages } = useLanguage()

  return (
    <a
      href={REPOSITORY_URL}
      target="_blank"
      rel="noreferrer"
      className={className}
    >
      GitHub
      <span className="visually-hidden"> {messages.common.newWindow}</span>
    </a>
  )
}
