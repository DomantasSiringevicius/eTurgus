import type { Role } from './Role.ts'

export interface User {
  id: string
  email: string
  userName: string
  role: Role
}