import { type Role } from '../types/users/Role.ts'

export const roleNames: Record<Role, string> = {
  Admin: 'Administratorius',
  Seller: 'Pardavėjas',
  Buyer: 'Pirkėjas',
}