import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/useAuth.ts'

function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    setError('')
    setSubmitting(true)

    try {
      await login(email, password)
      navigate('/')
    } catch (ex) {
      setError(ex instanceof Error ? ex.message : 'Nepavyko prisijungti.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section className="auth-card">
      <h1>Prisijungimas</h1>

      <form className="form" onSubmit={handleSubmit}>
        <div className="form-field">
          <label htmlFor="email">El. paštas</label>
          <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>

        <div className="form-field">
          <label htmlFor="password">Slaptažodis</label>
          <input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </div>

        {error && (
          <p className="notice notice--error" role="alert">
            {error}
          </p>
        )}

        <button type="submit" className="button button--primary" disabled={submitting}>
          {submitting ? 'Jungiamasi...' : 'Prisijungti'}
        </button>
      </form>

      <p className="auth-card__footer">
        Neturite paskyros? <Link to="/register">Registruokitės</Link>
      </p>
    </section>
  )
}

export default LoginPage
