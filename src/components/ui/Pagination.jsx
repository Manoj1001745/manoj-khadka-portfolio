import { cn } from '../../utils/cn'
import { Button } from './Button'

export function Pagination({ page, totalPages, onPageChange, className }) {
  if (!totalPages || totalPages <= 1) return null

  const canPrev = page > 1
  const canNext = page < totalPages

  const pages = []
  const start = Math.max(1, page - 2)
  const end = Math.min(totalPages, page + 2)
  for (let p = start; p <= end; p++) pages.push(p)

  return (
    <div className={cn('flex flex-wrap items-center gap-2', className)}>
      <Button
        variant="ghost"
        size="sm"
        disabled={!canPrev}
        onClick={() => onPageChange(page - 1)}
      >
        Prev
      </Button>
      {start > 1 ? (
        <>
          <PageBtn p={1} current={page} onClick={onPageChange} />
          <span className="px-1 text-xs text-muted-fg">…</span>
        </>
      ) : null}
      {pages.map((p) => (
        <PageBtn key={p} p={p} current={page} onClick={onPageChange} />
      ))}
      {end < totalPages ? (
        <>
          <span className="px-1 text-xs text-muted-fg">…</span>
          <PageBtn p={totalPages} current={page} onClick={onPageChange} />
        </>
      ) : null}
      <Button
        variant="ghost"
        size="sm"
        disabled={!canNext}
        onClick={() => onPageChange(page + 1)}
      >
        Next
      </Button>
    </div>
  )
}

function PageBtn({ p, current, onClick }) {
  const active = p === current
  return (
    <button
      type="button"
      onClick={() => onClick(p)}
      className={cn(
        'h-9 min-w-9 rounded-xl border px-3 text-sm transition',
        active
          ? 'bg-muted/70 text-fg border-border/60'
          : 'bg-transparent text-muted-fg border-border/40 hover:bg-muted/40 hover:text-fg',
      )}
    >
      {p}
    </button>
  )
}
