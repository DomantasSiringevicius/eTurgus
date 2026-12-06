import { useEffect, useState } from 'react'
import { getShopSummary } from '../../api/shops/getShopSummary.ts'
import type { ShopSummary } from '../../types/shops/ShopSummary.ts'
import Modal from '../common/Modal.tsx'

interface ShopSummaryModalProps {
  shopId: string
  onClose: () => void
}

function ShopSummaryModal({ shopId, onClose }: ShopSummaryModalProps) {
  const [summary, setSummary] = useState<ShopSummary | null>(null)
  const [error, setError] = useState('')

  useEffect(() => {
    getShopSummary(shopId)
      .then(setSummary)
      .catch((ex) => setError(ex instanceof Error ? ex.message : 'Nepavyko gauti suvestinės.'))
  }, [shopId])

  return (
    <Modal title={summary ? summary.name : 'Suvestinė'} onClose={onClose}>
      {error && (
        <p className="notice notice--error" role="alert">
          {error}
        </p>
      )}
      {!summary && !error && <p className="loading">Kraunama...</p>}

      {summary && (
        <dl className="summary-list">
          <dt>Prekių</dt>
          <dd>{summary.productCount}</dd>
          <dt>Vienetų sandėlyje</dt>
          <dd>{summary.totalQuantity}</dd>
          <dt>Atsiliepimų</dt>
          <dd>{summary.reviewCount}</dd>
          <dt>Vidutinis įvertinimas</dt>
          <dd>{summary.averageRating === null ? 'Dar nėra' : `${summary.averageRating.toFixed(1)} / 5`}</dd>
          <dt>El. paštas</dt>
          <dd>{summary.contactEmail}</dd>
          <dt>Telefonas</dt>
          <dd>{summary.contactPhone}</dd>
        </dl>
      )}

      <button type="button" className="button button--secondary" onClick={onClose}>
        Uždaryti
      </button>
    </Modal>
  )
}

export default ShopSummaryModal
