import { cn } from '@/lib/utils'

export function Container({ className, children }) {
  return (
    <div className={cn('mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8', className)}>{children}</div>
  )
}

export default function Section({ id, titleId, bleed = false, className, children }) {
  return (
    <section
      id={id}
      aria-labelledby={titleId ?? (id ? `${id}-title` : undefined)}
      className={cn('py-20 sm:py-24', className)}
    >
      {bleed ? children : <Container>{children}</Container>}
    </section>
  )
}
