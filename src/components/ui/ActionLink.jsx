import { cn } from '@/lib/utils'

const variants = {
  primary: 'bg-accent text-bg hover:bg-accent/90',
  outline:
    'border border-border-strong text-text hover:border-accent hover:bg-accent-dim hover:text-accent',
}

export default function ActionLink({ variant = 'primary', className, children, ...props }) {
  return (
    <a
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-md px-6 py-3 font-mono text-sm font-medium transition-colors',
        variants[variant],
        className,
      )}
      {...props}
    >
      {children}
    </a>
  )
}
