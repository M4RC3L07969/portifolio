import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { useTypewriter } from '@/hooks/useTypewriter'
import ActionLink from '@/components/ui/ActionLink'
import PointerGlow from '@/components/ui/PointerGlow'
import ProfilePhoto from '@/components/ui/ProfilePhoto'
import { Container } from '@/components/ui/Section'

export default function Hero() {
  const { t } = useTranslation()
  const phrases = useMemo(() => t('hero.typewriter', { returnObjects: true }), [t])
  const typed = useTypewriter(phrases)

  return (
    <section id="top" aria-labelledby="top-title" className="relative">
      <PointerGlow />

      <Container className="relative grid items-center gap-10 py-24 md:grid-cols-[1.6fr_1fr] md:gap-16 md:py-32">
        <div className="flex flex-col items-start gap-6">
          <p className="text-accent font-mono text-sm font-medium tracking-[0.2em]">
            {t('hero.greeting')}
          </p>

          <h1
            id="top-title"
            className="text-text text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl"
          >
            Marcelo Maia
          </h1>

          <p className="text-text-muted flex min-h-7 items-center font-mono text-base sm:text-lg">
            <span aria-hidden="true">
              {typed}
              <span className="text-accent animate-pulse">_</span>
            </span>
            <span className="sr-only">{t('hero.typewriterFallback')}</span>
          </p>

          <p className="text-text-muted max-w-2xl text-lg leading-relaxed">{t('hero.bio')}</p>

          <div className="flex flex-wrap gap-4 pt-4">
            <ActionLink href="#projects">{t('hero.viewProjects')}</ActionLink>
            <ActionLink href="#contact" variant="outline">
              {t('hero.contact')}
            </ActionLink>
          </div>
        </div>

        <div className="order-first w-40 sm:w-48 md:order-none md:w-full md:max-w-xs">
          <ProfilePhoto />
        </div>
      </Container>
    </section>
  )
}
