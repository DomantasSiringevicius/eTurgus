export interface Link {
  href: string
  rel: string
  method: string
}

export interface PagedResult<T> {
  items: T[]
  page: number
  pageSize: number
  totalCount: number
  totalPages: number
  links: Link[]
}

export interface Shop {
  id: string
  name: string
  description: string
  contactEmail: string
  contactPhone: string
  ownerId: string | null
  links: Link[]
}
