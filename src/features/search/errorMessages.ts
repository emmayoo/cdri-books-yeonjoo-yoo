import {
  BookApiError,
  type BookApiErrorReason,
} from '@/features/book/BookApiError'

const ERROR_MESSAGES: Record<BookApiErrorReason, string> = {
  network: '인터넷 연결을 확인한 뒤 다시 시도해 주세요.',
  quota: '지금은 검색 요청이 많아 이용할 수 없어요. 나중에 다시 시도해 주세요.',
  unauthorized: '검색 서비스 설정에 문제가 있어 책을 찾을 수 없어요.',
  maintenance: '책 검색 서비스가 점검 중이에요. 잠시 후 다시 시도해 주세요.',
  unknown: '잠시 후 다시 시도해 주세요.',
}

export function getErrorMessage(error: Error): string {
  return ERROR_MESSAGES[
    error instanceof BookApiError ? error.reason : 'unknown'
  ]
}
