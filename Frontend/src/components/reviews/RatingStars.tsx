interface RatingStarsProps {
  rating: number
}

function RatingStars({ rating }: RatingStarsProps) {
  return (
    <span className="stars" role="img" aria-label={`Įvertinimas ${rating} iš 5`}>
      {'★'.repeat(rating)}
      {'☆'.repeat(5 - rating)}
    </span>
  )
}

export default RatingStars
