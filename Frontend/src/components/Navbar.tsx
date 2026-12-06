import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import StorefrontIcon from '@mui/icons-material/Storefront'
import LoginIcon from '@mui/icons-material/Login'
import PersonAddIcon from '@mui/icons-material/PersonAdd'
import AccountCircleIcon from '@mui/icons-material/AccountCircle'
import LogoutIcon from '@mui/icons-material/Logout'
import MenuIcon from '@mui/icons-material/Menu'
import CloseIcon from '@mui/icons-material/Close'
import { useAuth } from '../auth/useAuth.ts'
import { roleNames } from '../constants/roleNames.ts'

function Navbar() {
  const { user, loading, logout } = useAuth()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)

  function closeMenu() {
    setMenuOpen(false)
  }

  async function handleLogout() {
    closeMenu()
    await logout()
    navigate('/')
  }

  return (
    <nav className="navbar" aria-label="Pagrindinis meniu">
      <Link to="/" className="navbar__brand" onClick={closeMenu}>
        eTurgus
      </Link>

      <button
        type="button"
        className="navbar__toggle"
        aria-label={menuOpen ? 'Uždaryti meniu' : 'Atidaryti meniu'}
        aria-expanded={menuOpen}
        aria-controls="navbar-menu"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? <CloseIcon /> : <MenuIcon />}
      </button>

      <div id="navbar-menu" className={menuOpen ? 'navbar__menu navbar__menu--open' : 'navbar__menu'}>
        <ul className="navbar__links">
          <li>
            <NavLink to="/" end className="navbar__link" onClick={closeMenu}>
              <StorefrontIcon fontSize="small" />
              Parduotuvės
            </NavLink>
          </li>
          {!loading && !user && (
            <>
              <li>
                <NavLink to="/login" className="navbar__link" onClick={closeMenu}>
                  <LoginIcon fontSize="small" />
                  Prisijungti
                </NavLink>
              </li>
              <li>
                <NavLink to="/register" className="navbar__link" onClick={closeMenu}>
                  <PersonAddIcon fontSize="small" />
                  Registruotis
                </NavLink>
              </li>
            </>
          )}
        </ul>

        {loading && <span>Kraunama...</span>}

        {user && (
          <div className="navbar__user">
            <span className="navbar__user-name">
              <AccountCircleIcon fontSize="small" />
              {user.userName} <span className="navbar__role">{roleNames[user.role]}</span>
            </span>
            <button type="button" className="button button--light button--small" onClick={handleLogout}>
              <LogoutIcon fontSize="small" />
              Atsijungti
            </button>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar
