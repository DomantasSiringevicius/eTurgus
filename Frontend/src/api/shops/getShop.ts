import type { Shop } from '../../types/shops/Shop.ts'
import { apiFetch } from '../client/apiFetch.ts'

export function getShop(shopId: string): Promise<Shop> {
  return apiFetch<Shop>(`/api/shops/${shopId}`)
}
