import type { Product } from '../../types/products/Product.ts'
import { apiFetch } from '../client/apiFetch.ts'

export function getProduct(shopId: string, productId: string): Promise<Product> {
  return apiFetch<Product>(`/api/shops/${shopId}/products/${productId}`)
}
