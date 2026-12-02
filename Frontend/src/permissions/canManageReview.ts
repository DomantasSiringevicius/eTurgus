import type { Review } from '../types/reviews/Review.ts'
import type { User } from '../types/users/User.ts'

export function canManageReview(user: User | null, review: Review): boolean {
  if (!user) {
    return false
  }
  return user.role === 'Admin' || review.authorId === user.id
}
