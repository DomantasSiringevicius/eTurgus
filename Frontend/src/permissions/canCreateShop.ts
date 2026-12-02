import type { User } from '../types/users/User.ts'

export function canCreateShop(user: User | null): boolean {
  return user?.role === 'Seller' || user?.role === 'Admin'
}
