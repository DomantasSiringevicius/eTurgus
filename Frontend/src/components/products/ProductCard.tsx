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
  return (
    <article>
      <img src={product.pictureUri} alt={product.name} loading="lazy" />
      <h3>
        <Link to={`/shops/${product.shopId}/products/${product.id}`}>{product.name}</Link>
      </h3>
      <p>{product.description}</p>
      <p>
        <strong>{formatPrice(product.price)}</strong> · {product.quantity > 0 ? `Liko ${product.quantity} vnt.` : 'Išparduota'}
      </p>

      {canManage && (
        <>
          <button type="button" onClick={() => onEdit(product)}>
            Redaguoti
          </button>{' '}
          <button type="button" onClick={() => onDelete(product)}>
            Ištrinti
          </button>
        </>
      )}
    </article>
  )
}

export default ProductCard
