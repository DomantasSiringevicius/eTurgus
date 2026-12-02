import type { Shop } from '../../types/shops/Shop.ts'
import type { ShopFormValues } from '../../types/shops/ShopFormValues.ts'
import { apiFetch } from '../client/apiFetch.ts'
import { toFormData } from '../utils/toFormData.ts'

export function createShop(values: ShopFormValues): Promise<Shop> {
  return apiFetch<Shop>('/api/shops', {
    method: 'POST',
    body: toFormData({
      Name: values.name,
      Description: values.description,
      ContactEmail: values.contactEmail,
      ContactPhone: values.contactPhone,
    }),
  })
}
