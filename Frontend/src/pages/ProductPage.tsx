import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getProduct } from '../api/products/getProduct.ts'
import { getReviews } from '../api/reviews/getReviews.ts'
import { useAuth } from '../auth/useAuth.ts'
import Pagination from '../components/common/Pagination.tsx'
import DeleteReviewModal from '../components/reviews/DeleteReviewModal.tsx'
import ReviewCard from '../components/reviews/ReviewCard.tsx'
import ReviewFormModal from '../components/reviews/ReviewFormModal.tsx'
import { canManageReview } from '../permissions/canManageReview.ts'
import type { PagedResult } from '../types/common/PagedResult.ts'
import type { Product } from '../types/products/Product.ts'
import type { Review } from '../types/reviews/Review.ts'
import { formatPrice } from '../utils/formatPrice.ts'

const PAGE_SIZE = 5

function ProductPage() {
  const { shopId = '', productId = '' } = useParams()
  const { user } = useAuth()

  const [product, setProduct] = useState<Product | null>(null)
  const [productError, setProductError] = useState('')

  const [result, setResult] = useState<PagedResult<Review> | null>(null)
  const [page, setPage] = useState(1)
  const [minRating, setMinRating] = useState<number | null>(null)
  const [reloadKey, setReloadKey] = useState(0)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  const [formOpen, setFormOpen] = useState(false)
  const [editingReview, setEditingReview] = useState<Review | null>(null)
  const [deletingReview, setDeletingReview] = useState<Review | null>(null)

  useEffect(() => {
    getProduct(shopId, productId)
      .then(setProduct)
      .catch((ex) => setProductError(ex instanceof Error ? ex.message : 'Nepavyko gauti prekės.'))
  }, [shopId, productId])

  useEffect(() => {
    getReviews(shopId, productId, page, PAGE_SIZE, minRating)
      .then((data) => {
        setResult(data)
        setError('')
      })
      .catch((ex) => setError(ex instanceof Error ? ex.message : 'Nepavyko gauti atsiliepimų.'))
  }, [shopId, productId, page, minRating, reloadKey])

  function handleMinRating(value: string) {
    setPage(1)
    setMinRating(value ? Number(value) : null)
  }

  function openCreate() {
    setEditingReview(null)
    setFormOpen(true)
  }

  function openEdit(review: Review) {
    setEditingReview(review)
    setFormOpen(true)
  }

  function handleSaved(text: string) {
    setFormOpen(false)
    setMessage(text)
    setReloadKey((key) => key + 1)
  }

  function handleDeleted(text: string) {
    setDeletingReview(null)
    setMessage(text)
    if (result && result.items.length === 1 && page > 1) {
      setPage(page - 1)
    } else {
      setReloadKey((key) => key + 1)
    }
  }

  if (productError) {
    return (
      <section>
        <p role="alert">{productError}</p>
        <Link to={`/shops/${shopId}`}>Grįžti į parduotuvę</Link>
      </section>
    )
  }

  if (!product) {
    return <p>Kraunama...</p>
  }

  return (
    <section>
      <Link to={`/shops/${shopId}`}>← Atgal į parduotuvę</Link>

      <h1>{product.name}</h1>
      <img src={product.pictureUri} alt={product.name} />
      <p>
        <strong>{formatPrice(product.price)}</strong> · {product.quantity > 0 ? `Liko ${product.quantity} vnt.` : 'Išparduota'}
      </p>
      <p>{product.description}</p>

      <h2>Atsiliepimai</h2>

      {message && <p role="status">{message}</p>}
      {error && <p role="alert">{error}</p>}

      {user ? (
        <button type="button" onClick={openCreate}>
          Rašyti atsiliepimą
        </button>
      ) : (
        <p>
          <Link to="/login">Prisijunkite</Link>, kad galėtumėte parašyti atsiliepimą.
        </p>
      )}

      <div>
        <label htmlFor="min-rating">Įvertinimas nuo</label>{' '}
        <select id="min-rating" value={minRating ?? ''} onChange={(e) => handleMinRating(e.target.value)}>
          <option value="">Visi</option>
          <option value="5">★★★★★</option>
          <option value="4">★★★★ ir daugiau</option>
          <option value="3">★★★ ir daugiau</option>
          <option value="2">★★ ir daugiau</option>
        </select>
      </div>

      {!result && !error && <p>Kraunama...</p>}

      {result && result.items.length === 0 && <p>Atsiliepimų nėra.</p>}

      {result &&
        result.items.map((review) => (
          <ReviewCard
            key={review.id}
            review={review}
            canManage={canManageReview(user, review)}
            onEdit={openEdit}
            onDelete={setDeletingReview}
          />
        ))}

      {result && <Pagination page={result.page} totalPages={result.totalPages} onChange={setPage} />}

      {formOpen && (
        <ReviewFormModal
          shopId={shopId}
          productId={product.id}
          review={editingReview}
          onClose={() => setFormOpen(false)}
          onSaved={handleSaved}
        />
      )}

      {deletingReview && (
        <DeleteReviewModal
          shopId={shopId}
          productId={product.id}
          review={deletingReview}
          onClose={() => setDeletingReview(null)}
          onDeleted={handleDeleted}
        />
      )}
    </section>
  )
}

export default ProductPage
