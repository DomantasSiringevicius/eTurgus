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
    <article className="card">
      <div className="card__body">
        <h2 className="card__title">
          <Link to={`/shops/${shop.id}`}>{shop.name}</Link>
        </h2>
        <p className="card__text">{shop.description}</p>
        <p className="card__meta">
          {shop.contactEmail}
          <br />
          {shop.contactPhone}
        </p>

        <div className="card__actions">
          <Link to={`/shops/${shop.id}`} className="button button--primary button--small">
            Prekės
          </Link>
          <button type="button" className="button button--secondary button--small" onClick={() => onSummary(shop)}>
            Suvestinė
          </button>
          {canManage && (
            <>
              <button type="button" className="button button--secondary button--small" onClick={() => onEdit(shop)}>
                Redaguoti
              </button>
              <button type="button" className="button button--danger button--small" onClick={() => onDelete(shop)}>
                Ištrinti
              </button>
            </>
          )}
        </div>
      </div>
    </article>
  )
}

export default ShopCard
