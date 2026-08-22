import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { useTypewriter } from '@/hooks/useTypewriter'
import ActionLink from '@/components/ui/ActionLink'
import { Container } from '@/components/ui/Section'

export default function Hero() {
  const { t } = useTranslation()
  const phrases = useMemo(() => t('hero.typewriter', { returnObjects: true }), [t])
  const typed = useTypewriter(phrases)

  return (
    <section id="top" aria-labelledby="top-title" className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="bg-accent/10 pointer-events-none absolute -top-40 left-1/2 h-[32rem] w-[64rem] -translate-x-1/2 rounded-full blur-[128px]"
      />

      <Container className="relative flex flex-col items-start justify-center gap-6 py-28 md:py-40">
        <p className="text-accent font-mono text-sm font-medium tracking-[0.2em]">
          {t('hero.greeting')}
        </p>

        <h1
          id="top-title"
          className="text-text text-5xl font-bold tracking-tight sm:text-6xl md:text-7xl"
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
      </Container>
    </section>
  )
}
