import { ButtonLink } from '@/components/ButtonLink'
import { StateMessage } from '@/components/StateMessage'
import { useLanguage } from '@/i18n/useLanguage'

export function NotFoundPage() {
  const { messages } = useLanguage()

  return (
    <>
      <title>{`${messages.notFound.title} | CERTICOS BOOKS`}</title>
      <StateMessage
        kind="notFound"
        headingLevel={1}
        title={messages.notFound.title}
        description={messages.notFound.description}
      >
        <ButtonLink to="/" size="large">
          {messages.notFound.action}
        </ButtonLink>
      </StateMessage>
    </>
  )
}
