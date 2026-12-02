import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/useAuth.ts'

function RegisterPage() {
  const { register } = useAuth()
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [userName, setUserName] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState('Buyer')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    setError('')
    setSubmitting(true)

    try {
      await register({ email, userName, password, role })
      navigate('/')
    } catch (ex) {
      setError(ex instanceof Error ? ex.message : 'Nepavyko užsiregistruoti.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section>
      <h1>Registracija</h1>

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="email">El. paštas</label>
          <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>

        <div>
          <label htmlFor="userName">Vardas</label>
          <input id="userName" type="text" value={userName} onChange={(e) => setUserName(e.target.value)} required />
        </div>

        <div>
          <label htmlFor="password">Slaptažodis</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            minLength={6}
            required
          />
        </div>

        <div>
          <label htmlFor="role">Rolė</label>
          <select id="role" value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="Buyer">Pirkėjas</option>
            <option value="Seller">Pardavėjas</option>
          </select>
        </div>

        {error && <p role="alert">{error}</p>}

        <button type="submit" disabled={submitting}>
          {submitting ? 'Registruojama...' : 'Registruotis'}
        </button>
      </form>

      <p>
        Jau turite paskyrą? <Link to="/login">Prisijunkite</Link>
      </p>
    </section>
  )
}

export default RegisterPage