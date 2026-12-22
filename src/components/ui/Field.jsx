import { forwardRef } from 'react'
import { cn } from '../../utils/cn'

export const Input = forwardRef(function Input({ className, ...props }, ref) {
  return (
    <input
      ref={ref}
      className={cn(
        'h-11 w-full rounded-xl bg-card/40 px-4 text-sm text-fg placeholder:text-muted-fg/80 border border-border/60 focus:outline-none focus:ring-2 focus:ring-ring/60',
        className,
      )}
      {...props}
    />
  )
})

export const Textarea = forwardRef(function Textarea({ className, ...props }, ref) {
  return (
    <textarea
      ref={ref}
      className={cn(
        'min-h-[120px] w-full rounded-xl bg-card/40 px-4 py-3 text-sm text-fg placeholder:text-muted-fg/80 border border-border/60 focus:outline-none focus:ring-2 focus:ring-ring/60',
        className,
      )}
      {...props}
    />
  )
})

export function Label({ className, ...props }) {
  return <label className={cn('text-sm font-medium text-fg', className)} {...props} />
}

export function HelperText({ className, ...props }) {
  return <p className={cn('text-xs text-muted-fg', className)} {...props} />
}
