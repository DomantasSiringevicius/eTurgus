interface PaginationProps {
  page: number
  totalPages: number
  onChange: (page: number) => void
}

function Pagination({ page, totalPages, onChange }: PaginationProps) {
  if (totalPages <= 1) {
    return null
  }

  return (
    <nav className="pagination" aria-label="Puslapiai">
      <button
        type="button"
        className="button button--secondary"
        onClick={() => onChange(page - 1)}
        disabled={page <= 1}
      >
        ← Ankstesnis
      </button>
      <span className="pagination__info">
        Puslapis {page} iš {totalPages}
      </span>
      <button
        type="button"
        className="button button--secondary"
        onClick={() => onChange(page + 1)}
        disabled={page >= totalPages}
      >
        Kitas →
      </button>
    </nav>
  )
}

export default Pagination
