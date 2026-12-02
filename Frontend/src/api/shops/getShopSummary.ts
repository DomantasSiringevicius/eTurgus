import type { ShopSummary } from '../../types/shops/ShopSummary.ts'
import { apiFetch } from '../client/apiFetch.ts'

export function getShopSummary(shopId: string): Promise<ShopSummary> {
  return apiFetch<ShopSummary>(`/api/shops/${shopId}/summary`)
}
