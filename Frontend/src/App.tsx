import { Link, Route, Routes } from 'react-router-dom'
import ShopsPage from './pages/ShopsPage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import RegisterPage from './pages/RegisterPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'

function App() {
  return (
    <>
      <nav>
        <Link to="/">Parduotuvės</Link> | <Link to="/login">Prisijungti</Link> |{' '}
        <Link to="/register">Registruotis</Link>
      </nav>

      <main>
        <Routes>
          <Route path="/" element={<ShopsPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </>
  )
}

export default App
