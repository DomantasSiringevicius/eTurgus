import type { PagedResult } from '../../types/common/PagedResult.ts'
import type { Review } from '../../types/reviews/Review.ts'
import { apiFetch } from '../client/apiFetch.ts'

export function getReviews(
  shopId: string,
  productId: string,
  page: number,
  pageSize: number,
  minRating: number | null,
): Promise<PagedResult<Review>> {
  const params = new URLSearchParams({ page: String(page), pageSize: String(pageSize) })
  if (minRating !== null) {
    params.set('minRating', String(minRating))
  }
  return apiFetch<PagedResult<Review>>(`/api/shops/${shopId}/products/${productId}/reviews?${params}`)
}
