import type { User } from '../../types/users/User.ts'
import { apiFetch } from '../client/apiFetch.ts'

export function getCurrentUser(): Promise<User> {
  return apiFetch<User>('/api/auth/me')
}