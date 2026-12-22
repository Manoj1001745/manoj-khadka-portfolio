import { cn } from '../../utils/cn'

export function Badge({ className, variant = 'default', ...props }) {
  const variants = {
    default: 'bg-muted text-fg border-border/60',
    primary: 'bg-primary/15 text-primary border-primary/30',
    accent: 'bg-accent/15 text-accent border-accent/30',
    success: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/25',
  }

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-medium',
        variants[variant] || variants.default,
        className,
      )}
      {...props}
    />
  )
}
