import type { RegisterForm } from '../../types/auth/RegisterForm.ts'
import type { User } from '../../types/users/User.ts'
import { apiFetch } from '../client/apiFetch.ts'
import { toFormData } from '../utils/toFormData.ts'

export function register(form: RegisterForm): Promise<User> {
  return apiFetch<User>('/api/auth/register', {
    method: 'POST',
    body: toFormData({
      Email: form.email,
      UserName: form.userName,
      Password: form.password,
      Role: form.role,
    }),
  })
}