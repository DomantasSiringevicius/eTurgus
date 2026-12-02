import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/useAuth.ts'
import { roleNames } from '../constants/roleNames.ts'

function Navbar() {
  const { user, loading, logout } = useAuth()
  const navigate = useNavigate()

  async function handleLogout() {
    await logout()
    navigate('/')
  }

  return (
    <nav>
      <Link to="/">Parduotuvės</Link>
      {' | '}
      {loading ? (
        <span>Kraunama...</span>
      ) : user ? (
        <>
          <span>
            {user.userName} ({roleNames[user.role]})
          </span>{' '}
          <button type="button" onClick={handleLogout}>
            Atsijungti
          </button>
        </>
      ) : (
        <>
          <Link to="/login">Prisijungti</Link>
          {' | '}
          <Link to="/register">Registruotis</Link>
        </>
      )}
    </nav>
  )
}

export default Navbar