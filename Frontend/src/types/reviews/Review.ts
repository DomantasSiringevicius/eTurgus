export interface Review {
  id: string
  title: string
  content: string
  rating: number
  author: string
  authorId: string | null
  productId: string
}
