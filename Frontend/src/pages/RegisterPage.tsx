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
    <section className="auth-card">
      <h1>Registracija</h1>

      <form className="form" onSubmit={handleSubmit}>
        <div className="form-field">
          <label htmlFor="email">El. paštas</label>
          <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>

        <div className="form-field">
          <label htmlFor="userName">Vardas</label>
          <input id="userName" type="text" value={userName} onChange={(e) => setUserName(e.target.value)} required />
        </div>

        <div className="form-field">
          <label htmlFor="password">Slaptažodis</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            minLength={6}
            required
          />
          <span className="form-hint">Bent 6 simboliai.</span>
        </div>

        <div className="form-field">
          <label htmlFor="role">Noriu</label>
          <select id="role" value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="Buyer">Pirkti (pirkėjas)</option>
            <option value="Seller">Parduoti (pardavėjas)</option>
          </select>
        </div>

        {error && (
          <p className="notice notice--error" role="alert">
            {error}
          </p>
        )}

        <button type="submit" className="button button--primary" disabled={submitting}>
          {submitting ? 'Registruojama...' : 'Registruotis'}
        </button>
      </form>

      <p className="auth-card__footer">
        Jau turite paskyrą? <Link to="/login">Prisijunkite</Link>
      </p>
    </section>
  )
}

export default RegisterPage
