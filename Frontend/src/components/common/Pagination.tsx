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
    <nav aria-label="Puslapiai">
      <button type="button" onClick={() => onChange(page - 1)} disabled={page <= 1}>
        Ankstesnis
      </button>
      <span>
        {' '}
        Puslapis {page} iš {totalPages}{' '}
      </span>
      <button type="button" onClick={() => onChange(page + 1)} disabled={page >= totalPages}>
        Kitas
      </button>
    </nav>
  )
}

export default Pagination
