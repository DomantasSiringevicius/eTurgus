import type { Review } from '../../types/reviews/Review.ts'
import type { ReviewFormValues } from '../../types/reviews/ReviewFormValues.ts'
import { apiFetch } from '../client/apiFetch.ts'
import { toFormData } from '../utils/toFormData.ts'

export function createReview(shopId: string, productId: string, values: ReviewFormValues): Promise<Review> {
  return apiFetch<Review>(`/api/shops/${shopId}/products/${productId}/reviews`, {
    method: 'POST',
    body: toFormData({
      Title: values.title,
      Content: values.content,
      Rating: values.rating,
    }),
  })
}
