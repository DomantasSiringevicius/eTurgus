import type { TokenResponse } from '../../types/auth/TokenResponse.ts'
import { apiFetch } from '../client/apiFetch.ts'
import { setAccessToken } from '../tokens/tokenStore.ts'
import { toFormData } from '../utils/toFormData.ts'

export async function login(email: string, password: string): Promise<void> {
  const token = await apiFetch<TokenResponse>('/api/auth/login', {
    method: 'POST',
    body: toFormData({ Email: email, Password: password }),
  })
  setAccessToken(token.accessToken)
}