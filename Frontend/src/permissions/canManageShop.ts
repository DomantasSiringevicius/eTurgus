import type { Shop } from '../types/shops/Shop.ts'
import type { User } from '../types/users/User.ts'

export function canManageShop(user: User | null, shop: Shop): boolean {
  if (!user) {
    return false
  }
  return user.role === 'Admin' || shop.ownerId === user.id
}
