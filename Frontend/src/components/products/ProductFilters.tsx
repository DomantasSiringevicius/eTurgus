import { useState, type FormEvent } from 'react'
import type { ProductFilters as Filters } from '../../types/products/ProductFilters.ts'

interface ProductFiltersProps {
  onApply: (filters: Filters) => void
}

const emptyFilters: Filters = { search: '', minPrice: '', maxPrice: '' }

function ProductFilters({ onApply }: ProductFiltersProps) {
  const [search, setSearch] = useState('')
  const [minPrice, setMinPrice] = useState('')
  const [maxPrice, setMaxPrice] = useState('')

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    onApply({ search: search.trim(), minPrice, maxPrice })
  }

  function handleClear() {
    setSearch('')
    setMinPrice('')
    setMaxPrice('')
    onApply(emptyFilters)
  }

  return (
    <form className="toolbar" onSubmit={handleSubmit} role="search">
      <div className="toolbar__field">
        <label htmlFor="product-search">Paieška</label>
        <input
          id="product-search"
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Prekės pavadinimas"
        />
      </div>
      <div className="toolbar__field toolbar__field--narrow">
        <label htmlFor="product-min-price">Kaina nuo, €</label>
        <input
          id="product-min-price"
          type="number"
          min="0"
          step="1"
          value={minPrice}
          onChange={(e) => setMinPrice(e.target.value)}
        />
      </div>
      <div className="toolbar__field toolbar__field--narrow">
        <label htmlFor="product-max-price">iki, €</label>
        <input
          id="product-max-price"
          type="number"
          min="0"
          step="1"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
        />
      </div>
      <button type="submit" className="button button--primary">
        Filtruoti
      </button>
      <button type="button" className="button button--secondary" onClick={handleClear}>
        Išvalyti
      </button>
    </form>
  )
}

export default ProductFilters
