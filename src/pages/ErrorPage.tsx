import { Button } from '@/components/Button'
import { StateMessage } from '@/components/StateMessage'

export function ErrorPage() {
  return (
    <>
      <title>화면을 보여줄 수 없어요 | CERTICOS BOOKS</title>
      <StateMessage
        kind="error"
        headingLevel={1}
        title="화면을 보여줄 수 없어요"
        description="예상하지 못한 문제가 생겼어요. 새로고침해 주세요."
      >
        <Button size="large" onClick={() => window.location.reload()}>
          새로고침
        </Button>
      </StateMessage>
    </>
  )
}
