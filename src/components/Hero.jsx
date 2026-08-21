import { useTranslation } from 'react-i18next'
import { useTypewriter } from '../hooks/useTypewriter'

export default function Hero() {
  const { t } = useTranslation()
  const phrases = t('hero.typewriter', { returnObjects: true })
  const typed = useTypewriter(phrases)

  return (
    <section className="mx-auto flex max-w-6xl flex-col items-start justify-center gap-6 px-4 py-28 sm:px-6 md:py-36 lg:px-8">
      <p className="font-mono text-sm text-accent">{t('hero.greeting')}</p>
      <h1 className="text-4xl font-bold sm:text-5xl md:text-6xl">Marcelo Maia</h1>
      <p className="h-7 font-mono text-base text-text-muted sm:text-lg">
        {typed}
        <span className="animate-pulse text-accent">_</span>
      </p>
      <p className="max-w-2xl text-text-muted">{t('hero.bio')}</p>
      <div className="flex flex-wrap gap-4 pt-2">
        <a
          href="#projects"
          className="rounded-md bg-accent px-6 py-3 font-mono text-sm font-medium text-bg transition-opacity hover:opacity-90"
        >
          {t('hero.viewProjects')}
        </a>
        <a
          href="#contact"
          className="rounded-md border border-border px-6 py-3 font-mono text-sm font-medium text-text transition-colors hover:border-accent hover:text-accent"
        >
          {t('hero.contact')}
        </a>
      </div>
    </section>
  )
}
