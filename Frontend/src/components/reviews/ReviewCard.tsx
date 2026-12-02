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
    <article>
      <h3>{review.title}</h3>
      <RatingStars rating={review.rating} />
      <p>{review.content}</p>
      <p>— {review.author}</p>

      {canManage && (
        <>
          <button type="button" onClick={() => onEdit(review)}>
            Redaguoti
          </button>{' '}
          <button type="button" onClick={() => onDelete(review)}>
            Ištrinti
          </button>
        </>
      )}
    </article>
  )
}

export default ReviewCard
