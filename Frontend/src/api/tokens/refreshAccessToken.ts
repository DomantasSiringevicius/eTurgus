import { API_URL } from '../../config/api.ts'
import type { TokenResponse } from '../../types/auth/TokenResponse.ts'
import { setAccessToken } from './tokenStore.ts'

let refreshPromise: Promise<boolean> | null = null

export function refreshAccessToken(): Promise<boolean> {
  if (!refreshPromise) {
    refreshPromise = fetch(`${API_URL}/api/auth/refresh`, { method: 'POST', credentials: 'include' })
      .then(async (response) => {
        if (!response.ok) {
          setAccessToken(null)
          return false
        }
        const data: TokenResponse = await response.json()
        setAccessToken(data.accessToken)
        return true
      })
      .catch(() => false)
      .finally(() => {
        refreshPromise = null
      })
  }
  return refreshPromise
}