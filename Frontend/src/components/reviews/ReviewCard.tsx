import type { Review } from '../../types/reviews/Review.ts'
import RatingStars from './RatingStars.tsx'

interface ReviewCardProps {
  review: Review
  canManage: boolean
  onEdit: (review: Review) => void
  onDelete: (review: Review) => void
}

function ReviewCard({ review, canManage, onEdit, onDelete }: ReviewCardProps) {
  return (
    <article className="review-card">
      <div className="review-card__header">
        <h3>{review.title}</h3>
        <RatingStars rating={review.rating} />
      </div>
      <p>{review.content}</p>
      <p className="review-card__author">— {review.author}</p>

      {canManage && (
        <div className="form-actions">
          <button type="button" className="button button--secondary button--small" onClick={() => onEdit(review)}>
            Redaguoti
          </button>
          <button type="button" className="button button--danger button--small" onClick={() => onDelete(review)}>
            Ištrinti
          </button>
        </div>
      )}
    </article>
  )
}

export default ReviewCard
