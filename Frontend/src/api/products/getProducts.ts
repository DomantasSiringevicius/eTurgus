import type { PagedResult } from '../../types/common/PagedResult.ts'
import type { Product } from '../../types/products/Product.ts'
import type { ProductFilters } from '../../types/products/ProductFilters.ts'
import { apiFetch } from '../client/apiFetch.ts'

export function getProducts(
  shopId: string,
  page: number,
  pageSize: number,
  filters: ProductFilters,
): Promise<PagedResult<Product>> {
  const params = new URLSearchParams({ page: String(page), pageSize: String(pageSize) })
  if (filters.search) {
    params.set('search', filters.search)
  }
  if (filters.minPrice) {
    params.set('minPrice', filters.minPrice)
  }
  if (filters.maxPrice) {
    params.set('maxPrice', filters.maxPrice)
  }
  return apiFetch<PagedResult<Product>>(`/api/shops/${shopId}/products?${params}`)
}
