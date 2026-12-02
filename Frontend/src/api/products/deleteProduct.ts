import { apiFetch } from '../client/apiFetch.ts'

export function deleteProduct(shopId: string, productId: string): Promise<void> {
  return apiFetch<void>(`/api/shops/${shopId}/products/${productId}`, { method: 'DELETE' })
}
