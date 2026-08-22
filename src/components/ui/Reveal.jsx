import { useReveal } from '@/hooks/useInView'

export default function Reveal({ as: Tag = 'div', delay = 0, className, children, ...props }) {
  return (
    <Tag {...props} {...useReveal(delay)} className={className}>
      {children}
    </Tag>
  )
}
