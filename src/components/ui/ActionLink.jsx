import { cn } from '@/lib/utils'

const variants = {
  primary: 'bg-accent text-bg hover:bg-accent/90 [--glare-color:rgba(255,255,255,0.5)]',
  outline:
    'border-border-strong text-text hover:border-accent hover:bg-accent-dim hover:text-accent border [--glare-color:rgba(187,154,247,0.3)]',
}

export default function ActionLink({ variant = 'primary', className, children, ...props }) {
  return (
    <a
      className={cn(
        'glare inline-flex items-center justify-center gap-2 rounded-md px-6 py-3 font-mono text-sm font-medium transition-colors',
        variants[variant],
        className,
      )}
      {...props}
    >
      {children}
    </a>
  )
}
