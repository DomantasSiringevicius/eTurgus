import { API_URL } from '../../config/api.ts'
import { refreshAccessToken } from '../tokens/refreshAccessToken.ts'
import { getAccessToken } from '../tokens/tokenStore.ts'
import { ApiError } from './apiError.ts'
import { readError } from './readError.ts'

function send(path: string, options: RequestInit): Promise<Response> {
  const headers = new Headers(options.headers)
  const token = getAccessToken()
  if (token) {
    headers.set('Authorization', `Bearer ${token}`)
  }
  return fetch(`${API_URL}${path}`, { ...options, headers, credentials: 'include' })
}

export async function apiFetch<T>(path: string, options: RequestInit = {}): Promise<T> {
  let response = await send(path, options)

  if (response.status === 401 && !path.startsWith('/api/auth/')) {
    const refreshed = await refreshAccessToken()
    if (refreshed) {
      response = await send(path, options)
    }
  }

  if (!response.ok) {
    throw new ApiError(response.status, await readError(response))
  }

  if (response.status === 204) {
    return undefined as T
  }

  return response.json()
}