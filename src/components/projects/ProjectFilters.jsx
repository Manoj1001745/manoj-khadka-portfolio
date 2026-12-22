import { PROJECT_FILTERS } from '../../data/projects'
import { cn } from '../../utils/cn'

export function ProjectFilters({ active, onChange, counts }) {
  return (
    <div
      role="tablist"
      aria-label="Filter projects"
      className="flex max-w-full gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >
      {PROJECT_FILTERS.map((filter) => {
        const selected = active === filter.id
        const count = counts?.[filter.id] ?? 0
        return (
          <button
            key={filter.id}
            type="button"
            role="tab"
            id={`project-filter-${filter.id}`}
            aria-selected={selected}
            aria-controls="project-grid"
            onClick={() => onChange(filter.id)}
            className={cn(
              'inline-flex shrink-0 items-center gap-2 rounded-xl border px-3.5 py-2 text-sm transition duration-300',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/70',
              selected
                ? 'border-transparent bg-gradient-to-r from-primary to-accent text-white shadow-premium'
                : 'border-border/70 bg-card/40 text-muted-fg hover:border-primary/40 hover:text-fg',
            )}
          >
            <span>{filter.label}</span>
            <span
              className={cn(
                'rounded-md px-1.5 py-0.5 text-[11px] tabular-nums',
                selected ? 'bg-white/20 text-white' : 'bg-muted/70 text-fg',
              )}
            >
              {count}
            </span>
          </button>
        )
      })}
    </div>
  )
}
