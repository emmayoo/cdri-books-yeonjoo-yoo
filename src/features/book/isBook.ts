import { getProperty } from '@/utils/getProperty'
import { isHttpUrl } from '@/utils/isHttpUrl'
import { isString } from '@/utils/isString'
import type { Book } from './types'

const TEXT_FIELDS: (keyof Book)[] = ['id', 'title', 'contents', 'publisher']

function isDetailUrl(value: unknown): boolean {
  return value === null || (isString(value) && isHttpUrl(value))
}

export function isBook(value: unknown): value is Book {
  return (
    TEXT_FIELDS.every((field) => isString(getProperty(value, field))) &&
    isDetailUrl(getProperty(value, 'detailUrl')) &&
    Array.isArray(getProperty(value, 'authors')) &&
    typeof getProperty(value, 'price') === 'number'
  )
}
