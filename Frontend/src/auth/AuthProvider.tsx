import { useEffect, useState, type ReactNode } from 'react'
import { getCurrentUser } from '../api/auth/getCurrentUser.ts'
import { login as loginRequest } from '../api/auth/login.ts'
import { logout as logoutRequest } from '../api/auth/logout.ts'
import { register as registerRequest } from '../api/auth/register.ts'
import { refreshAccessToken } from '../api/tokens/refreshAccessToken.ts'
import type { RegisterForm } from '../types/auth/RegisterForm.ts'
import type { User } from '../types/users/User.ts'
import { AuthContext } from './AuthContext.ts'

function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    refreshAccessToken()
      .then(async (refreshed) => {
        if (refreshed) {
          setUser(await getCurrentUser())
        }
      })
      .catch(() => setUser(null))
      .finally(() => setLoading(false))
  }, [])

  async function login(email: string, password: string) {
    await loginRequest(email, password)
    setUser(await getCurrentUser())
  }

  async function register(form: RegisterForm) {
    await registerRequest(form)
    await login(form.email, form.password)
  }

  async function logout() {
    await logoutRequest()
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export default AuthProvider