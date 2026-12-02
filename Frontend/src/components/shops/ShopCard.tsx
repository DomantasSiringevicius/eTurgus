import { Link } from 'react-router-dom'
import type { Shop } from '../../types/shops/Shop.ts'

interface ShopCardProps {
  shop: Shop
  canManage: boolean
  onSummary: (shop: Shop) => void
  onEdit: (shop: Shop) => void
  onDelete: (shop: Shop) => void
}

function ShopCard({ shop, canManage, onSummary, onEdit, onDelete }: ShopCardProps) {
  return (
    <article>
      <h2>
        <Link to={`/shops/${shop.id}`}>{shop.name}</Link>
      </h2>
      <p>{shop.description}</p>
      <p>
        {shop.contactEmail} · {shop.contactPhone}
      </p>

      <button type="button" onClick={() => onSummary(shop)}>
        Suvestinė
      </button>
      {canManage && (
        <>
          {' '}
          <button type="button" onClick={() => onEdit(shop)}>
            Redaguoti
          </button>{' '}
          <button type="button" onClick={() => onDelete(shop)}>
            Ištrinti
          </button>
        </>
      )}
    </article>
  )
}

export default ShopCard
