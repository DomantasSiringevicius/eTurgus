import type { Link } from '../common/Link.ts'

export interface Shop {
  id: string
  name: string
  description: string
  contactEmail: string
  contactPhone: string
  ownerId: string | null
  links: Link[]
}