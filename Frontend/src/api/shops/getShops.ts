import type { PagedResult } from '../../types/common/PagedResult.ts'
import type { Shop } from '../../types/shops/Shop.ts'
import { apiFetch } from '../client/apiFetch.ts'

export function getShops(): Promise<PagedResult<Shop>> {
  return apiFetch<PagedResult<Shop>>('/api/shops')
}