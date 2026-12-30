import { getProperty } from '@/utils/getProperty'
import { isDateText } from '@/utils/isDateText'
import { isHttpUrl } from '@/utils/isHttpUrl'
import { isString } from '@/utils/isString'
import type { Book } from './types'

const TEXT_FIELDS: (keyof Book)[] = [
  'id',
  'title',
  'contents',
  'publisher',
  'status',
]

function isNames(value: unknown): boolean {
  return Array.isArray(value) && value.every(isString)
}

function isImageUrl(value: unknown): boolean {
  return value === null || isString(value)
}

function isDetailUrl(value: unknown): boolean {
  return value === null || (isString(value) && isHttpUrl(value))
}

function isPublishedDate(value: unknown): boolean {
  return value === null || isDateText(value)
}

function isPrice(value: unknown): boolean {
  return value === null || typeof value === 'number'
}

export function isBook(value: unknown): value is Book {
  return (
    TEXT_FIELDS.every((field) => isString(getProperty(value, field))) &&
    isDetailUrl(getProperty(value, 'detailUrl')) &&
    isImageUrl(getProperty(value, 'thumbnailUrl')) &&
    isImageUrl(getProperty(value, 'coverUrl')) &&
    isNames(getProperty(value, 'authors')) &&
    isNames(getProperty(value, 'translators')) &&
    isPublishedDate(getProperty(value, 'publishedDate')) &&
    isPrice(getProperty(value, 'price')) &&
    isPrice(getProperty(value, 'salePrice'))
  )
}
