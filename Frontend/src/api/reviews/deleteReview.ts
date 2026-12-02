import { apiFetch } from '../client/apiFetch.ts'

export function deleteReview(shopId: string, productId: string, reviewId: string): Promise<void> {
  return apiFetch<void>(`/api/shops/${shopId}/products/${productId}/reviews/${reviewId}`, { method: 'DELETE' })
}
