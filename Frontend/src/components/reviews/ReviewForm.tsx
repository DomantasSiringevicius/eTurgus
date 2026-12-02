import { useState, type FormEvent } from 'react'
import type { ReviewFormValues } from '../../types/reviews/ReviewFormValues.ts'
import RatingInput from './RatingInput.tsx'

interface ReviewFormProps {
  initialValues: ReviewFormValues
  submitLabel: string
  onSubmit: (values: ReviewFormValues) => Promise<void>
  onCancel: () => void
}

function ReviewForm({ initialValues, submitLabel, onSubmit, onCancel }: ReviewFormProps) {
  const [title, setTitle] = useState(initialValues.title)
  const [content, setContent] = useState(initialValues.content)
  const [rating, setRating] = useState(initialValues.rating)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    setError('')
    setSubmitting(true)

    try {
      await onSubmit({ title, content, rating })
    } catch (ex) {
      setError(ex instanceof Error ? ex.message : 'Nepavyko išsaugoti.')
      setSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label htmlFor="review-title">Pavadinimas</label>
        <input id="review-title" type="text" value={title} onChange={(e) => setTitle(e.target.value)} required />
      </div>

      <div>
        <label htmlFor="review-content">Atsiliepimas</label>
        <textarea
          id="review-content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={4}
          required
        />
      </div>

      <RatingInput value={rating} onChange={setRating} />

      {error && <p role="alert">{error}</p>}

      <button type="submit" disabled={submitting}>
        {submitting ? 'Saugoma...' : submitLabel}
      </button>{' '}
      <button type="button" onClick={onCancel}>
        Atšaukti
      </button>
    </form>
  )
}

export default ReviewForm
