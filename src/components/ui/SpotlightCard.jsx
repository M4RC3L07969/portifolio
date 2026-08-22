import { cn } from '@/lib/utils'

export default function SpotlightCard({ as: Tag = 'div', className, children, ...props }) {
  const handlePointerMove = (event) => {
    const card = event.currentTarget
    const rect = card.getBoundingClientRect()
    card.style.setProperty('--spotlight-x', `${event.clientX - rect.left}px`)
    card.style.setProperty('--spotlight-y', `${event.clientY - rect.top}px`)
  }

  return (
    <Tag onPointerMove={handlePointerMove} className={cn('spotlight-card', className)} {...props}>
      {children}
    </Tag>
  )
}
