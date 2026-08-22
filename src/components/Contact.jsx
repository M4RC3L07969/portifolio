import { useTranslation } from 'react-i18next'
import { SiGithub, SiGmail } from 'react-icons/si'
import { FaLinkedin } from 'react-icons/fa6'
import ActionLink from '@/components/ui/ActionLink'
import Section from '@/components/ui/Section'

const links = [
  { name: 'GitHub', href: 'https://github.com/M4RC3L07969', Icon: SiGithub, external: true },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/marcelo-j%C3%BAnior/',
    Icon: FaLinkedin,
    external: true,
  },
  { name: 'Email', href: 'mailto:jrmaia.marcelo@gmail.com', Icon: SiGmail, external: false },
]

export default function Contact() {
  const { t } = useTranslation()

  return (
    <Section id="contact" className="border-border border-t">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-accent font-mono text-sm font-medium tracking-[0.2em]">
          {t('contact.eyebrow')}
        </p>
        <h2
          id="contact-title"
          className="text-text mt-3 text-3xl font-bold tracking-tight sm:text-4xl"
        >
          {t('contact.title')}
        </h2>
        <p className="text-text-muted mt-5 text-lg leading-relaxed">{t('contact.description')}</p>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          {links.map(({ name, href, Icon, external }) => (
            <ActionLink
              key={name}
              href={href}
              variant="outline"
              target={external ? '_blank' : undefined}
              rel={external ? 'noreferrer noopener' : undefined}
              aria-label={external ? t('contact.linkLabel', { name }) : undefined}
            >
              <Icon className="text-lg" />
              {name}
            </ActionLink>
          ))}
        </div>
      </div>
    </Section>
  )
}
