import { cn } from '../../utils/cn'

export function Card({ className, ...props }) {
  return <div className={cn('glass rounded-xl shadow-premium', className)} {...props} />
}

export function CardHeader({ className, ...props }) {
  return <div className={cn('p-5 sm:p-6', className)} {...props} />
}

export function CardBody({ className, ...props }) {
  return <div className={cn('px-5 pb-5 sm:px-6 sm:pb-6', className)} {...props} />
}
