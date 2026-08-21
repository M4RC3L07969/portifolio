import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import LanguageSwitcher from './LanguageSwitcher'

const links = [
  { href: '#about', key: 'nav.about' },
  { href: '#tech-stack', key: 'nav.stack' },
  { href: '#projects', key: 'nav.projects' },
  { href: '#contact', key: 'nav.contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { t } = useTranslation()

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-bg/80 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <a href="#" className="font-mono text-lg font-bold text-accent">
          marcelo<span className="text-text">.dev</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          <ul className="flex gap-8 font-mono text-sm text-text-muted">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="transition-colors hover:text-accent">
                  {t(link.key)}
                </a>
              </li>
            ))}
          </ul>
          <LanguageSwitcher />
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="flex flex-col gap-1.5 p-2 md:hidden"
          aria-label={t('nav.openMenu')}
          aria-expanded={open}
        >
          <span className="block h-0.5 w-6 bg-text" />
          <span className="block h-0.5 w-6 bg-text" />
          <span className="block h-0.5 w-6 bg-text" />
        </button>
      </nav>

      {open && (
        <div className="flex flex-col gap-4 border-t border-border px-4 py-4 md:hidden">
          <ul className="flex flex-col gap-4 font-mono text-sm text-text-muted">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block transition-colors hover:text-accent"
                >
                  {t(link.key)}
                </a>
              </li>
            ))}
          </ul>
          <div className="self-start">
            <LanguageSwitcher />
          </div>
        </div>
      )}
    </header>
  )
}
