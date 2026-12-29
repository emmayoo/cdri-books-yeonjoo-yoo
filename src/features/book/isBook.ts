import { getProperty } from '@/utils/getProperty'
import { isString } from '@/utils/isString'
import type { Book } from './types'

const TEXT_FIELDS: (keyof Book)[] = [
  'id',
  'title',
  'contents',
  'publisher',
  'detailUrl',
]

export function isBook(value: unknown): value is Book {
  return (
    TEXT_FIELDS.every((field) => isString(getProperty(value, field))) &&
    Array.isArray(getProperty(value, 'authors')) &&
    typeof getProperty(value, 'price') === 'number'
  )
}
