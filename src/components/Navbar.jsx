import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import LanguageSwitcher from '@/components/LanguageSwitcher'
import { Container } from '@/components/ui/Section'
import { cn } from '@/lib/utils'

const links = [
  { href: '#about', key: 'nav.about' },
  { href: '#tech-stack', key: 'nav.stack' },
  { href: '#projects', key: 'nav.projects' },
  { href: '#contact', key: 'nav.contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { t } = useTranslation()
  const toggleRef = useRef(null)

  useEffect(() => {
    if (!open) return

    const handleKeyDown = (event) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      toggleRef.current?.focus()
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [open])

  return (
    <header className="border-border bg-bg/85 sticky top-0 z-50 border-b backdrop-blur">
      <Container>
        <nav aria-label={t('nav.home')}>
          <div className="flex items-center justify-between py-4">
            <a
              href="#top"
              aria-label={t('nav.home')}
              className="text-accent font-mono text-lg font-bold"
            >
              marcelo<span className="text-text">.dev</span>
            </a>

            <div className="hidden items-center gap-8 md:flex">
              <ul className="text-text-muted flex gap-8 font-mono text-sm">
                {links.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className="hover:text-accent transition-colors">
                      {t(link.key)}
                    </a>
                  </li>
                ))}
              </ul>
              <LanguageSwitcher />
            </div>

            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen((isOpen) => !isOpen)}
              className="relative h-10 w-10 md:hidden"
              aria-label={open ? t('nav.closeMenu') : t('nav.openMenu')}
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              <span
                className={cn(
                  'bg-text absolute left-1/2 block h-0.5 w-6 -translate-x-1/2 transition-all duration-200',
                  open ? 'top-1/2 -translate-y-1/2 rotate-45' : 'top-3',
                )}
              />
              <span
                className={cn(
                  'bg-text absolute top-1/2 left-1/2 block h-0.5 w-6 -translate-x-1/2 -translate-y-1/2 transition-opacity duration-200',
                  open && 'opacity-0',
                )}
              />
              <span
                className={cn(
                  'bg-text absolute left-1/2 block h-0.5 w-6 -translate-x-1/2 transition-all duration-200',
                  open ? 'top-1/2 -translate-y-1/2 -rotate-45' : 'bottom-3',
                )}
              />
            </button>
          </div>

          <div id="mobile-menu" hidden={!open} className="border-border border-t pb-4 md:hidden">
            <ul className="text-text-muted flex flex-col font-mono text-sm">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="hover:text-accent block py-3 transition-colors"
                  >
                    {t(link.key)}
                  </a>
                </li>
              ))}
            </ul>
            <div className="pt-3">
              <LanguageSwitcher />
            </div>
          </div>
        </nav>
      </Container>
    </header>
  )
}
