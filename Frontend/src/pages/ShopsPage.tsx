import { useEffect, useState, type FormEvent } from 'react'
import { getShops } from '../api/shops/getShops.ts'
import { useAuth } from '../auth/useAuth.ts'
import Pagination from '../components/common/Pagination.tsx'
import DeleteShopModal from '../components/shops/DeleteShopModal.tsx'
import ShopCard from '../components/shops/ShopCard.tsx'
import ShopFormModal from '../components/shops/ShopFormModal.tsx'
import ShopSummaryModal from '../components/shops/ShopSummaryModal.tsx'
import { canCreateShop } from '../permissions/canCreateShop.ts'
import { canManageShop } from '../permissions/canManageShop.ts'
import type { PagedResult } from '../types/common/PagedResult.ts'
import type { Shop } from '../types/shops/Shop.ts'

const PAGE_SIZE = 5

function ShopsPage() {
  const { user } = useAuth()

  const [result, setResult] = useState<PagedResult<Shop> | null>(null)
  const [page, setPage] = useState(1)
  const [searchInput, setSearchInput] = useState('')
  const [search, setSearch] = useState('')
  const [reloadKey, setReloadKey] = useState(0)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  const [formOpen, setFormOpen] = useState(false)
  const [editingShop, setEditingShop] = useState<Shop | null>(null)
  const [deletingShop, setDeletingShop] = useState<Shop | null>(null)
  const [summaryShopId, setSummaryShopId] = useState<string | null>(null)

  useEffect(() => {
    getShops(page, PAGE_SIZE, search)
      .then((data) => {
        setResult(data)
        setError('')
      })
      .catch((ex) => setError(ex instanceof Error ? ex.message : 'Nepavyko gauti parduotuvių.'))
  }, [page, search, reloadKey])

  function handleSearch(event: FormEvent) {
    event.preventDefault()
    setPage(1)
    setSearch(searchInput.trim())
  }

  function openCreate() {
    setEditingShop(null)
    setFormOpen(true)
  }

  function openEdit(shop: Shop) {
    setEditingShop(shop)
    setFormOpen(true)
  }

  function handleSaved(text: string) {
    setFormOpen(false)
    setMessage(text)
    setReloadKey((key) => key + 1)
  }

  function handleDeleted(text: string) {
    setDeletingShop(null)
    setMessage(text)
    if (result && result.items.length === 1 && page > 1) {
      setPage(page - 1)
    } else {
      setReloadKey((key) => key + 1)
    }
  }

  return (
    <section>
      <h1>Parduotuvės</h1>

      {message && <p role="status">{message}</p>}
      {error && <p role="alert">{error}</p>}

      {canCreateShop(user) && (
        <button type="button" onClick={openCreate}>
          Nauja parduotuvė
        </button>
      )}

      <form onSubmit={handleSearch} role="search">
        <label htmlFor="shop-search">Paieška</label>{' '}
        <input
          id="shop-search"
          type="search"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          placeholder="Parduotuvės pavadinimas"
        />{' '}
        <button type="submit">Ieškoti</button>
      </form>

      {!result && !error && <p>Kraunama...</p>}

      {result && result.items.length === 0 && <p>Parduotuvių nerasta.</p>}

      {result &&
        result.items.map((shop) => (
          <ShopCard
            key={shop.id}
            shop={shop}
            canManage={canManageShop(user, shop)}
            onSummary={(s) => setSummaryShopId(s.id)}
            onEdit={openEdit}
            onDelete={setDeletingShop}
          />
        ))}

      {result && <Pagination page={result.page} totalPages={result.totalPages} onChange={setPage} />}

      {formOpen && <ShopFormModal shop={editingShop} onClose={() => setFormOpen(false)} onSaved={handleSaved} />}

      {deletingShop && (
        <DeleteShopModal shop={deletingShop} onClose={() => setDeletingShop(null)} onDeleted={handleDeleted} />
      )}

      {summaryShopId && <ShopSummaryModal shopId={summaryShopId} onClose={() => setSummaryShopId(null)} />}
    </section>
  )
}

export default ShopsPage
