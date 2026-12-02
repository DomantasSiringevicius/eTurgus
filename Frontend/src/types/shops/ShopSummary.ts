export interface ShopSummary {
  id: string
  name: string
  description: string
  contactEmail: string
  contactPhone: string
  productCount: number
  totalQuantity: number
  reviewCount: number
  averageRating: number | null
}
