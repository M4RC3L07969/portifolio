import { useTranslation } from 'react-i18next'
import { SiGithub, SiGmail } from 'react-icons/si'
import { FaLinkedin } from 'react-icons/fa6'
import ActionLink from '@/components/ui/ActionLink'
import Reveal from '@/components/ui/Reveal'
import Section from '@/components/ui/Section'
import SectionHeading from '@/components/ui/SectionHeading'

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
      <SectionHeading
        id="contact-title"
        eyebrow={t('contact.eyebrow')}
        title={t('contact.title')}
        description={t('contact.description')}
        className="mx-auto max-w-2xl text-center"
      />

      <Reveal delay={140} className="mt-10 flex flex-wrap justify-center gap-4">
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
      </Reveal>
    </Section>
  )
}
