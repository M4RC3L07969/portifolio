import { useTranslation } from 'react-i18next'
import { FiArrowUp } from 'react-icons/fi'
import { useScrolledPast } from '@/hooks/useScrolledPast'
import { cn } from '@/lib/utils'

export default function BackToTop() {
  const { t } = useTranslation()
  const visible = useScrolledPast(600)

  return (
    <a
      href="#top"
      aria-label={t('a11y.backToTop')}
      tabIndex={visible ? undefined : -1}
      aria-hidden={visible ? undefined : 'true'}
      className={cn(
        'border-border-strong bg-surface text-text hover:border-accent hover:text-accent fixed right-5 bottom-5 z-40 flex size-11 items-center justify-center rounded-full border shadow-lg transition-all duration-300',
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-3 opacity-0',
      )}
    >
      <FiArrowUp />
    </a>
  )
}
