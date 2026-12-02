import { useState } from 'react'
import { deleteProduct } from '../../api/products/deleteProduct.ts'
import type { Product } from '../../types/products/Product.ts'
import Modal from '../common/Modal.tsx'

interface DeleteProductModalProps {
  shopId: string
  product: Product
  onClose: () => void
  onDeleted: (message: string) => void
}

function DeleteProductModal({ shopId, product, onClose, onDeleted }: DeleteProductModalProps) {
  const [error, setError] = useState('')
  const [deleting, setDeleting] = useState(false)

  async function handleDelete() {
    setError('')
    setDeleting(true)

    try {
      await deleteProduct(shopId, product.id)
      onDeleted(`Prekė „${product.name}“ ištrinta.`)
    } catch (ex) {
      setError(ex instanceof Error ? ex.message : 'Nepavyko ištrinti.')
      setDeleting(false)
    }
  }

  return (
    <Modal title="Ištrinti prekę" onClose={onClose}>
      <p>Ar tikrai norite ištrinti „{product.name}“? Kartu bus ištrinti visi jos atsiliepimai.</p>

      {error && <p role="alert">{error}</p>}

      <button type="button" onClick={handleDelete} disabled={deleting}>
        {deleting ? 'Trinama...' : 'Ištrinti'}
      </button>{' '}
      <button type="button" onClick={onClose}>
        Atšaukti
      </button>
    </Modal>
  )
}

export default DeleteProductModal
