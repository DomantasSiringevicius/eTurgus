import { useState } from 'react'
import { deleteReview } from '../../api/reviews/deleteReview.ts'
import type { Review } from '../../types/reviews/Review.ts'
import Modal from '../common/Modal.tsx'

interface DeleteReviewModalProps {
  shopId: string
  productId: string
  review: Review
  onClose: () => void
  onDeleted: (message: string) => void
}

function DeleteReviewModal({ shopId, productId, review, onClose, onDeleted }: DeleteReviewModalProps) {
  const [error, setError] = useState('')
  const [deleting, setDeleting] = useState(false)

  async function handleDelete() {
    setError('')
    setDeleting(true)

    try {
      await deleteReview(shopId, productId, review.id)
      onDeleted('Atsiliepimas ištrintas.')
    } catch (ex) {
      setError(ex instanceof Error ? ex.message : 'Nepavyko ištrinti.')
      setDeleting(false)
    }
  }

  return (
    <Modal title="Ištrinti atsiliepimą" onClose={onClose}>
      <p>Ar tikrai norite ištrinti atsiliepimą „{review.title}“?</p>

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

export default DeleteReviewModal
