import { useReveal } from '@/hooks/useInView'
import { cn } from '@/lib/utils'

export default function SectionHeading({ id, eyebrow, title, description, className }) {
  return (
    <div {...useReveal()} className={cn('max-w-3xl', className)}>
      <p className="text-accent font-mono text-sm font-medium tracking-[0.2em]">{eyebrow}</p>
      <h2 id={id} className="text-text mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
        {title}
      </h2>
      {description && <p className="text-text-muted mt-5 text-lg leading-relaxed">{description}</p>}
    </div>
  )
}
