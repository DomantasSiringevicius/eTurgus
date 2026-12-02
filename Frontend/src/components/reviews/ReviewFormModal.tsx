import { createReview } from '../../api/reviews/createReview.ts'
import { updateReview } from '../../api/reviews/updateReview.ts'
import type { Review } from '../../types/reviews/Review.ts'
import type { ReviewFormValues } from '../../types/reviews/ReviewFormValues.ts'
import Modal from '../common/Modal.tsx'
import ReviewForm from './ReviewForm.tsx'

interface ReviewFormModalProps {
  shopId: string
  productId: string
  review: Review | null
  onClose: () => void
  onSaved: (message: string) => void
}

const emptyValues: ReviewFormValues = {
  title: '',
  content: '',
  rating: 5,
}

function ReviewFormModal({ shopId, productId, review, onClose, onSaved }: ReviewFormModalProps) {
  const initialValues: ReviewFormValues = review
    ? { title: review.title, content: review.content, rating: review.rating }
    : emptyValues

  async function handleSubmit(values: ReviewFormValues) {
    if (review) {
      await updateReview(shopId, productId, review.id, values)
      onSaved('Atsiliepimas atnaujintas.')
    } else {
      await createReview(shopId, productId, values)
      onSaved('Ačiū! Atsiliepimas paskelbtas.')
    }
  }

  return (
    <Modal title={review ? 'Redaguoti atsiliepimą' : 'Naujas atsiliepimas'} onClose={onClose}>
      <ReviewForm
        initialValues={initialValues}
        submitLabel={review ? 'Išsaugoti' : 'Paskelbti'}
        onSubmit={handleSubmit}
        onCancel={onClose}
      />
    </Modal>
  )
}

export default ReviewFormModal
