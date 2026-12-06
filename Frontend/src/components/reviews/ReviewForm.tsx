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
    <form className="form" onSubmit={handleSubmit}>
      <div className="form-field">
        <label htmlFor="review-title">Pavadinimas</label>
        <input id="review-title" type="text" value={title} onChange={(e) => setTitle(e.target.value)} required />
      </div>

      <RatingInput value={rating} onChange={setRating} />

      <div className="form-field">
        <label htmlFor="review-content">Atsiliepimas</label>
        <textarea
          id="review-content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={4}
          required
        />
      </div>

      {error && (
        <p className="notice notice--error" role="alert">
          {error}
        </p>
      )}

      <div className="form-actions">
        <button type="submit" className="button button--primary" disabled={submitting}>
          {submitting ? 'Saugoma...' : submitLabel}
        </button>
        <button type="button" className="button button--secondary" onClick={onCancel}>
          Atšaukti
        </button>
      </div>
    </form>
  )
}

export default ReviewForm
