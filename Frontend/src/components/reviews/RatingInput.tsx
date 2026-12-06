interface RatingInputProps {
  value: number
  onChange: (rating: number) => void
}

const ratings = [1, 2, 3, 4, 5]

function RatingInput({ value, onChange }: RatingInputProps) {
  return (
    <fieldset className="form-field rating-input">
      <legend>Įvertinimas</legend>
      <div className="rating-input__options">
        {ratings.map((rating) => (
          <label key={rating} className="rating-input__option">
            <input
              type="radio"
              name="rating"
              value={rating}
              checked={value === rating}
              onChange={() => onChange(rating)}
              aria-label={`${rating} iš 5`}
            />
            <span>{'★'.repeat(rating)}</span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}

export default RatingInput
