import { useState } from 'react'
import { deleteShop } from '../../api/shops/deleteShop.ts'
import type { Shop } from '../../types/shops/Shop.ts'
import Modal from '../common/Modal.tsx'

interface DeleteShopModalProps {
  shop: Shop
  onClose: () => void
  onDeleted: (message: string) => void
}

function DeleteShopModal({ shop, onClose, onDeleted }: DeleteShopModalProps) {
  const [error, setError] = useState('')
  const [deleting, setDeleting] = useState(false)

  async function handleDelete() {
    setError('')
    setDeleting(true)

    try {
      await deleteShop(shop.id)
      onDeleted(`Parduotuvė „${shop.name}“ ištrinta.`)
    } catch (ex) {
      setError(ex instanceof Error ? ex.message : 'Nepavyko ištrinti.')
      setDeleting(false)
    }
  }

  return (
    <Modal title="Ištrinti parduotuvę" onClose={onClose}>
      <p>
        Ar tikrai norite ištrinti „{shop.name}“? Kartu bus ištrintos visos jos prekės ir atsiliepimai.
      </p>

      {error && (
        <p className="notice notice--error" role="alert">
          {error}
        </p>
      )}

      <div className="form-actions">
        <button type="button" className="button button--danger" onClick={handleDelete} disabled={deleting}>
          {deleting ? 'Trinama...' : 'Ištrinti'}
        </button>
        <button type="button" className="button button--secondary" onClick={onClose}>
          Atšaukti
        </button>
      </div>
    </Modal>
  )
}

export default DeleteShopModal
