import { Link, NavLink, useNavigate } from 'react-router-dom'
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
    <nav className="navbar" aria-label="Pagrindinis meniu">
      <Link to="/" className="navbar__brand">
        eTurgus
      </Link>

      <ul className="navbar__links">
        <li>
          <NavLink to="/" end className="navbar__link">
            Parduotuvės
          </NavLink>
        </li>
        {!loading && !user && (
          <>
            <li>
              <NavLink to="/login" className="navbar__link">
                Prisijungti
              </NavLink>
            </li>
            <li>
              <NavLink to="/register" className="navbar__link">
                Registruotis
              </NavLink>
            </li>
          </>
        )}
      </ul>

      {loading && <span>Kraunama...</span>}

      {user && (
        <div className="navbar__user">
          <span>
            {user.userName} <span className="navbar__role">{roleNames[user.role]}</span>
          </span>
          <button type="button" className="button button--light button--small" onClick={handleLogout}>
            Atsijungti
          </button>
        </div>
      )}
    </nav>
  )
}

export default Navbar
