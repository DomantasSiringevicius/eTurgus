interface RatingInputProps {
  value: number
  onChange: (rating: number) => void
}

const ratings = [1, 2, 3, 4, 5]

function RatingInput({ value, onChange }: RatingInputProps) {
  return (
    <fieldset>
      <legend>Įvertinimas</legend>
      {ratings.map((rating) => (
        <label key={rating}>
          <input
            type="radio"
            name="rating"
            value={rating}
            checked={value === rating}
            onChange={() => onChange(rating)}
          />
          {'★'.repeat(rating)}{' '}
        </label>
      ))}
    </fieldset>
  )
}

export default RatingInput
