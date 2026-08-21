import { useTranslation } from 'react-i18next'

const items = [
  { label: 'Building', key: 'about.items.building' },
  { label: 'Learning', key: 'about.items.learning' },
  { label: 'Exploring', key: 'about.items.exploring' },
  { label: 'Goal', key: 'about.items.goal' },
]

export default function About() {
  const { t } = useTranslation()

  return (
    <section id="about" className="mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:px-8">
      <h2 className="font-mono text-sm text-accent">{t('about.heading')}</h2>
      <p className="mt-4 max-w-3xl text-lg text-text-muted">{t('about.bio')}</p>

      <dl className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
        {items.map((item) => (
          <div
            key={item.label}
            className="rounded-lg border border-border bg-surface p-5"
          >
            <dt className="font-mono text-sm font-semibold text-accent">{item.label}</dt>
            <dd className="mt-2 text-sm text-text-muted">{t(item.key)}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
