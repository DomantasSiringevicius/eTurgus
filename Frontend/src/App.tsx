import { Route, Routes } from 'react-router-dom'
import Footer from './components/Footer.tsx'
import Navbar from './components/Navbar.tsx'
import ShopsPage from './pages/ShopsPage.tsx'
import ShopPage from './pages/ShopPage.tsx'
import ProductPage from './pages/ProductPage.tsx'
import LoginPage from './pages/LoginPage.tsx'
import RegisterPage from './pages/RegisterPage.tsx'
import NotFoundPage from './pages/NotFoundPage.tsx'

function App() {
  return (
    <>
      <header className="site-header">
        <div className="site-header__inner">
          <Navbar />
        </div>
      </header>

      <main className="site-main">
        <Routes>
          <Route path="/" element={<ShopsPage />} />
          <Route path="/shops/:shopId" element={<ShopPage />} />
          <Route path="/shops/:shopId/products/:productId" element={<ProductPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <Footer />
    </>
  )
}

export default App
