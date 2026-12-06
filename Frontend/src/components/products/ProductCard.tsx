import { Link } from 'react-router-dom'
import type { Product } from '../../types/products/Product.ts'
import { formatPrice } from '../../utils/formatPrice.ts'

interface ProductCardProps {
  product: Product
  canManage: boolean
  onEdit: (product: Product) => void
  onDelete: (product: Product) => void
}

function ProductCard({ product, canManage, onEdit, onDelete }: ProductCardProps) {
  const productUrl = `/shops/${product.shopId}/products/${product.id}`

  return (
    <article className="card">
      <Link to={productUrl}>
        <img className="card__image" src={product.pictureUri} alt={product.name} loading="lazy" />
      </Link>
      <div className="card__body">
        <h3 className="card__title">
          <Link to={productUrl}>{product.name}</Link>
        </h3>
        <p className="card__text">{product.description}</p>
        <p>
          <span className="card__price">{formatPrice(product.price)}</span>{' '}
          {product.quantity > 0 ? (
            <span className="badge">Liko {product.quantity} vnt.</span>
          ) : (
            <span className="badge badge--muted">Išparduota</span>
          )}
        </p>

        {canManage && (
          <div className="card__actions">
            <button type="button" className="button button--secondary button--small" onClick={() => onEdit(product)}>
              Redaguoti
            </button>
            <button type="button" className="button button--danger button--small" onClick={() => onDelete(product)}>
              Ištrinti
            </button>
          </div>
        )}
      </div>
    </article>
  )
}

export default ProductCard
