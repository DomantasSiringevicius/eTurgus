import { apiFetch } from '../client/apiFetch.ts'
import { setAccessToken } from '../tokens/tokenStore.ts'

export async function logout(): Promise<void> {
  await apiFetch<void>('/api/auth/logout', { method: 'POST' })
  setAccessToken(null)
}