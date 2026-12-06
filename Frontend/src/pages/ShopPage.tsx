import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getProducts } from '../api/products/getProducts.ts'
import { getShop } from '../api/shops/getShop.ts'
import { useAuth } from '../auth/useAuth.ts'
import Pagination from '../components/common/Pagination.tsx'
import DeleteProductModal from '../components/products/DeleteProductModal.tsx'
import ProductCard from '../components/products/ProductCard.tsx'
import ProductFilters from '../components/products/ProductFilters.tsx'
import ProductFormModal from '../components/products/ProductFormModal.tsx'
import { canManageShop } from '../permissions/canManageShop.ts'
import type { PagedResult } from '../types/common/PagedResult.ts'
import type { Product } from '../types/products/Product.ts'
import type { ProductFilters as Filters } from '../types/products/ProductFilters.ts'
import type { Shop } from '../types/shops/Shop.ts'

const PAGE_SIZE = 6

function ShopPage() {
  const { shopId = '' } = useParams()
  const { user } = useAuth()

  const [shop, setShop] = useState<Shop | null>(null)
  const [shopError, setShopError] = useState('')

  const [result, setResult] = useState<PagedResult<Product> | null>(null)
  const [page, setPage] = useState(1)
  const [filters, setFilters] = useState<Filters>({ search: '', minPrice: '', maxPrice: '' })
  const [reloadKey, setReloadKey] = useState(0)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  const [formOpen, setFormOpen] = useState(false)
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  const [deletingProduct, setDeletingProduct] = useState<Product | null>(null)

  useEffect(() => {
    getShop(shopId)
      .then(setShop)
      .catch((ex) => setShopError(ex instanceof Error ? ex.message : 'Nepavyko gauti parduotuvės.'))
  }, [shopId])

  useEffect(() => {
    getProducts(shopId, page, PAGE_SIZE, filters)
      .then((data) => {
        setResult(data)
        setError('')
      })
      .catch((ex) => setError(ex instanceof Error ? ex.message : 'Nepavyko gauti prekių.'))
  }, [shopId, page, filters, reloadKey])

  function handleFilters(newFilters: Filters) {
    setPage(1)
    setFilters(newFilters)
  }

  function openCreate() {
    setEditingProduct(null)
    setFormOpen(true)
  }

  function openEdit(product: Product) {
    setEditingProduct(product)
    setFormOpen(true)
  }

  function handleSaved(text: string) {
    setFormOpen(false)
    setMessage(text)
    setReloadKey((key) => key + 1)
  }

  function handleDeleted(text: string) {
    setDeletingProduct(null)
    setMessage(text)
    if (result && result.items.length === 1 && page > 1) {
      setPage(page - 1)
    } else {
      setReloadKey((key) => key + 1)
    }
  }

  if (shopError) {
    return (
      <section className="empty-state">
        <p className="notice notice--error" role="alert">
          {shopError}
        </p>
        <Link to="/" className="button button--primary">
          Grįžti į parduotuves
        </Link>
      </section>
    )
  }

  if (!shop) {
    return <p className="loading">Kraunama...</p>
  }

  const canManage = canManageShop(user, shop)

  return (
    <section>
      <Link to="/" className="back-link">
        ← Visos parduotuvės
      </Link>

      <div className="shop-hero">
        <h1>{shop.name}</h1>
        <p>{shop.description}</p>
        <p className="shop-hero__contacts">
          {shop.contactEmail} · {shop.contactPhone}
        </p>
      </div>

      <div className="page-header">
        <h2>Prekės</h2>
        {canManage && (
          <button type="button" className="button button--primary" onClick={openCreate}>
            + Nauja prekė
          </button>
        )}
      </div>

      {message && (
        <p className="notice notice--success" role="status">
          {message}
        </p>
      )}
      {error && (
        <p className="notice notice--error" role="alert">
          {error}
        </p>
      )}

      <ProductFilters onApply={handleFilters} />

      {!result && !error && <p className="loading">Kraunama...</p>}

      {result && result.items.length === 0 && <p className="empty-state">Prekių nerasta.</p>}

      {result && result.items.length > 0 && (
        <div className="card-grid">
          {result.items.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              canManage={canManage}
              onEdit={openEdit}
              onDelete={setDeletingProduct}
            />
          ))}
        </div>
      )}

      {result && <Pagination page={result.page} totalPages={result.totalPages} onChange={setPage} />}

      {formOpen && (
        <ProductFormModal
          shopId={shop.id}
          product={editingProduct}
          onClose={() => setFormOpen(false)}
          onSaved={handleSaved}
        />
      )}

      {deletingProduct && (
        <DeleteProductModal
          shopId={shop.id}
          product={deletingProduct}
          onClose={() => setDeletingProduct(null)}
          onDeleted={handleDeleted}
        />
      )}
    </section>
  )
}

export default ShopPage
