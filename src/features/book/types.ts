export interface Book {
  id: string
  title: string
  contents: string
  authors: string[]
  translators: string[]
  publisher: string
  publishedDate: string | null
  price: number
  salePrice: number | null
  thumbnailUrl: string | null
  coverUrl: string | null
  detailUrl: string
  status: string
}
