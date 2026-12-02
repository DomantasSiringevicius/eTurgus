import type { Product } from '../../types/products/Product.ts'
import type { ProductFormValues } from '../../types/products/ProductFormValues.ts'
import { apiFetch } from '../client/apiFetch.ts'
import { toFormData } from '../utils/toFormData.ts'

export function updateProduct(shopId: string, productId: string, values: ProductFormValues): Promise<Product> {
  return apiFetch<Product>(`/api/shops/${shopId}/products/${productId}`, {
    method: 'PUT',
    body: toFormData({
      Name: values.name,
      Description: values.description,
      Price: values.price,
      Quantity: values.quantity,
      PictureUri: values.pictureUri,
    }),
  })
}
