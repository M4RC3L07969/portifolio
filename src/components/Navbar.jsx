import { useState } from 'react'

const links = [
  { href: '#about', label: 'Sobre' },
  { href: '#tech-stack', label: 'Stack' },
  { href: '#projects', label: 'Projetos' },
  { href: '#contact', label: 'Contato' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-bg/80 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <a href="#" className="font-mono text-lg font-bold text-accent">
          marcelo<span className="text-text">.dev</span>
        </a>

        <ul className="hidden gap-8 font-mono text-sm text-text-muted md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="transition-colors hover:text-accent">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="flex flex-col gap-1.5 p-2 md:hidden"
          aria-label="Abrir menu"
          aria-expanded={open}
        >
          <span className="block h-0.5 w-6 bg-text" />
          <span className="block h-0.5 w-6 bg-text" />
          <span className="block h-0.5 w-6 bg-text" />
        </button>
      </nav>

      {open && (
        <ul className="flex flex-col gap-4 border-t border-border px-4 py-4 font-mono text-sm text-text-muted md:hidden">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="block transition-colors hover:text-accent"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}
