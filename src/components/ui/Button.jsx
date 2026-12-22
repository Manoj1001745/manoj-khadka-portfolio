import { forwardRef } from 'react'
import { cn } from '../../utils/cn'

export const Button = forwardRef(function Button(
  { as: Comp = 'button', className, variant = 'primary', size = 'md', ...props },
  ref,
) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-xl font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/70 disabled:opacity-50 disabled:pointer-events-none'

  const variants = {
    primary:
      'bg-primary text-primary-fg hover:bg-primary/90 shadow-premium shadow-primary/10',
    ghost:
      'bg-transparent text-fg hover:bg-muted/60 border border-border/60',
    subtle: 'bg-muted text-fg hover:bg-muted/80',
    danger:
      'bg-rose-600 text-white hover:bg-rose-700 focus-visible:ring-rose-500/60',
  }

  const sizes = {
    sm: 'h-9 px-3 text-sm',
    md: 'h-11 px-4 text-sm',
    lg: 'h-12 px-5 text-base',
  }

  return (
    <Comp
      ref={ref}
      className={cn(base, variants[variant] || variants.primary, sizes[size] || sizes.md, className)}
      {...props}
    />
  )
})
