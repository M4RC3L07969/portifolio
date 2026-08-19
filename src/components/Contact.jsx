import { SiGithub, SiGmail } from 'react-icons/si'
import { FaLinkedin } from 'react-icons/fa6'

const links = [
  { label: 'GitHub', href: 'https://github.com/M4RC3L07969', Icon: SiGithub },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/marcelo-júnior/',
    Icon: FaLinkedin,
  },
  { label: 'Email', href: 'mailto:jrmaia.marcelo@gmail.com', Icon: SiGmail },
]

export default function Contact() {
  return (
    <footer id="contact" className="border-t border-border">
      <div className="mx-auto max-w-6xl px-4 py-24 text-center sm:px-6 lg:px-8">
        <h2 className="font-mono text-sm text-accent">04. Contato</h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-text-muted">
          Aberto a oportunidades em IA aplicada ou backend orientado a dados. Bora conversar.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          {links.map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 rounded-md border border-border px-5 py-3 font-mono text-sm text-text transition-colors hover:border-accent hover:text-accent"
            >
              <Icon className="text-lg" aria-hidden="true" />
              {label}
            </a>
          ))}
        </div>

        <p className="mt-16 font-mono text-xs text-text-muted">
          © {new Date().getFullYear()} Marcelo Maia. Feito com React &amp; Tailwind CSS.
        </p>
      </div>
    </footer>
  )
}
