import { Button } from '@/components/Button'
import { StateMessage } from '@/components/StateMessage'
import { useLanguage } from '@/i18n/useLanguage'

export function ErrorPage() {
  const { messages } = useLanguage()

  return (
    <>
      <title>{`${messages.error.title} | CERTICOS BOOKS`}</title>
      <StateMessage
        kind="error"
        headingLevel={1}
        title={messages.error.title}
        description={messages.error.description}
      >
        <Button size="large" onClick={() => window.location.reload()}>
          {messages.error.action}
        </Button>
      </StateMessage>
    </>
  )
}
