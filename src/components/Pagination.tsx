type Props = {
  page: number
  totalPages: number
  onPageChange: (page: number) => void
}

export function Pagination({ page, totalPages, onPageChange }: Props) {
  const prev = () => onPageChange(Math.max(1, page - 1))
  const next = () => onPageChange(Math.min(totalPages, page + 1))
  const canPrev = page > 1
  const canNext = page < totalPages

  if (totalPages <= 1) return null

  return (
    <div className="flex items-center justify-center gap-3">
      <button
        onClick={prev}
        disabled={!canPrev}
        className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-slate-800 shadow-sm hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
      >
        Previous
      </button>
      <span className="text-sm text-slate-700">Page {page} of {totalPages}</span>
      <button
        onClick={next}
        disabled={!canNext}
        className="rounded-lg bg-primary-700 px-3 py-1.5 text-white shadow-sm hover:bg-primary-800 disabled:cursor-not-allowed disabled:opacity-50"
      >
        Next
      </button>
    </div>
  )
}
