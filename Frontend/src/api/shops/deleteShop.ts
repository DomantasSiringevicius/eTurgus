import { apiFetch } from '../client/apiFetch.ts'

export function deleteShop(shopId: string): Promise<void> {
  return apiFetch<void>(`/api/shops/${shopId}`, { method: 'DELETE' })
}
