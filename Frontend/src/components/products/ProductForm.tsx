import { useState, type FormEvent } from 'react'
import type { ProductFormValues } from '../../types/products/ProductFormValues.ts'

interface ProductFormProps {
  initialValues: ProductFormValues
  submitLabel: string
  onSubmit: (values: ProductFormValues) => Promise<void>
  onCancel: () => void
}

function ProductForm({ initialValues, submitLabel, onSubmit, onCancel }: ProductFormProps) {
  const [name, setName] = useState(initialValues.name)
  const [description, setDescription] = useState(initialValues.description)
  const [price, setPrice] = useState(initialValues.price ? String(initialValues.price) : '')
  const [quantity, setQuantity] = useState(String(initialValues.quantity))
  const [pictureUri, setPictureUri] = useState(initialValues.pictureUri)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    setError('')
    setSubmitting(true)

    try {
      await onSubmit({
        name,
        description,
        price: Number(price),
        quantity: Number(quantity),
        pictureUri,
      })
    } catch (ex) {
      setError(ex instanceof Error ? ex.message : 'Nepavyko išsaugoti.')
      setSubmitting(false)
    }
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <div className="form-field">
        <label htmlFor="product-name">Pavadinimas</label>
        <input id="product-name" type="text" value={name} onChange={(e) => setName(e.target.value)} required />
      </div>

      <div className="form-field">
        <label htmlFor="product-description">Aprašymas</label>
        <textarea
          id="product-description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={4}
          required
        />
      </div>

      <div className="form-field">
        <label htmlFor="product-price">Kaina, €</label>
        <input
          id="product-price"
          type="number"
          min="0.01"
          step="0.01"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
        />
      </div>

      <div className="form-field">
        <label htmlFor="product-quantity">Kiekis</label>
        <input
          id="product-quantity"
          type="number"
          min="0"
          step="1"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          required
        />
      </div>

      <div className="form-field">
        <label htmlFor="product-picture">Nuotraukos adresas</label>
        <input
          id="product-picture"
          type="url"
          value={pictureUri}
          onChange={(e) => setPictureUri(e.target.value)}
          placeholder="https://..."
          required
        />
      </div>

      {pictureUri && <img className="form-preview" src={pictureUri} alt="Nuotraukos peržiūra" />}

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

export default ProductForm
