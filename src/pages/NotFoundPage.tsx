import { ButtonLink } from '@/components/ButtonLink'
import { StateMessage } from '@/components/StateMessage'

export function NotFoundPage() {
  return (
    <>
      <title>찾는 페이지가 없어요 | CERTICOS BOOKS</title>
      <StateMessage
        kind="notFound"
        headingLevel={1}
        title="찾는 페이지가 없어요"
        description="주소가 바뀌었거나 사라진 페이지예요."
      >
        <ButtonLink to="/" size="large">
          도서 검색으로 가기
        </ButtonLink>
      </StateMessage>
    </>
  )
}
