import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { FiCheck } from 'react-icons/fi'
import { SiGmail } from 'react-icons/si'
import { cn } from '@/lib/utils'

export default function CopyEmail({ address, className }) {
  const { t } = useTranslation()
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const timeout = setTimeout(() => setCopied(false), 2000)
    return () => clearTimeout(timeout)
  }, [copied])

  const handleClick = async () => {
    try {
      await navigator.clipboard.writeText(address)
      setCopied(true)
    } catch {
      window.location.href = `mailto:${address}`
    }
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      title={address}
      aria-label={t('contact.copyEmail', { address })}
      className={cn(
        'glare border-border-strong text-text hover:border-accent hover:bg-accent-dim hover:text-accent inline-flex items-center justify-center gap-2 rounded-md border px-6 py-3 font-mono text-sm font-medium transition-colors [--glare-color:rgba(187,154,247,0.3)]',
        className,
      )}
    >
      {copied ? <FiCheck className="text-accent text-lg" /> : <SiGmail className="text-lg" />}
      <span aria-hidden="true">{copied ? t('contact.copied') : 'Email'}</span>
      <output className="sr-only">{copied ? t('contact.copied') : ''}</output>
    </button>
  )
}
