import { useTranslation } from 'react-i18next'
import { SiGithub } from 'react-icons/si'
import { FaLinkedin } from 'react-icons/fa6'
import ActionLink from '@/components/ui/ActionLink'
import CopyEmail from '@/components/ui/CopyEmail'
import Reveal from '@/components/ui/Reveal'
import Section from '@/components/ui/Section'
import SectionHeading from '@/components/ui/SectionHeading'

const EMAIL = 'jrmaia.marcelo@gmail.com'

const links = [
  { name: 'GitHub', href: 'https://github.com/M4RC3L07969', Icon: SiGithub },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/marcelo-j%C3%BAnior/', Icon: FaLinkedin },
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
        {links.map(({ name, href, Icon }) => (
          <ActionLink
            key={name}
            href={href}
            variant="outline"
            target="_blank"
            rel="noreferrer noopener"
            aria-label={t('contact.linkLabel', { name })}
          >
            <Icon className="text-lg" />
            {name}
          </ActionLink>
        ))}

        <CopyEmail address={EMAIL} />
      </Reveal>
    </Section>
  )
}
