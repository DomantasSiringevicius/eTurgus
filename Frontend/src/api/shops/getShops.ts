import type { PagedResult } from '../../types/common/PagedResult.ts'
import type { Shop } from '../../types/shops/Shop.ts'
import { apiFetch } from '../client/apiFetch.ts'

export function getShops(page: number, pageSize: number, search: string): Promise<PagedResult<Shop>> {
  const params = new URLSearchParams({ page: String(page), pageSize: String(pageSize) })
  if (search) {
    params.set('search', search)
  }
  return apiFetch<PagedResult<Shop>>(`/api/shops?${params}`)
}
