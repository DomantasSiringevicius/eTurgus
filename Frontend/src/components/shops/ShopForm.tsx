import { useState, type FormEvent } from 'react'
import type { ShopFormValues } from '../../types/shops/ShopFormValues.ts'

interface ShopFormProps {
  initialValues: ShopFormValues
  submitLabel: string
  onSubmit: (values: ShopFormValues) => Promise<void>
  onCancel: () => void
}

function ShopForm({ initialValues, submitLabel, onSubmit, onCancel }: ShopFormProps) {
  const [name, setName] = useState(initialValues.name)
  const [description, setDescription] = useState(initialValues.description)
  const [contactEmail, setContactEmail] = useState(initialValues.contactEmail)
  const [contactPhone, setContactPhone] = useState(initialValues.contactPhone)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    setError('')
    setSubmitting(true)

    try {
      await onSubmit({ name, description, contactEmail, contactPhone })
    } catch (ex) {
      setError(ex instanceof Error ? ex.message : 'Nepavyko išsaugoti.')
      setSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label htmlFor="shop-name">Pavadinimas</label>
        <input id="shop-name" type="text" value={name} onChange={(e) => setName(e.target.value)} required />
      </div>

      <div>
        <label htmlFor="shop-description">Aprašymas</label>
        <textarea
          id="shop-description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={4}
          required
        />
      </div>

      <div>
        <label htmlFor="shop-email">Kontaktinis el. paštas</label>
        <input
          id="shop-email"
          type="email"
          value={contactEmail}
          onChange={(e) => setContactEmail(e.target.value)}
          required
        />
      </div>

      <div>
        <label htmlFor="shop-phone">Telefonas</label>
        <input
          id="shop-phone"
          type="tel"
          value={contactPhone}
          onChange={(e) => setContactPhone(e.target.value)}
          placeholder="+37060000000"
          required
        />
      </div>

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

export default ShopForm
