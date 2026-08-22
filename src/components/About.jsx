import { useTranslation } from 'react-i18next'
import Section from '@/components/ui/Section'
import SectionHeading from '@/components/ui/SectionHeading'
import SpotlightCard from '@/components/ui/SpotlightCard'
import { useReveal } from '@/hooks/useInView'

const itemIds = ['building', 'learning', 'exploring', 'goal']

function AboutCard({ id, delay }) {
  const { t } = useTranslation()

  return (
    <SpotlightCard
      {...useReveal(delay)}
      className="border-border bg-surface hover:border-border-strong rounded-xl border p-6"
    >
      <dt className="text-accent font-mono text-sm font-semibold tracking-wide">
        {t(`about.items.${id}.label`)}
      </dt>
      <dd className="text-text-muted mt-3 leading-relaxed">{t(`about.items.${id}.text`)}</dd>
    </SpotlightCard>
  )
}

export default function About() {
  const { t } = useTranslation()

  return (
    <Section id="about">
      <SectionHeading
        id="about-title"
        eyebrow={t('about.eyebrow')}
        title={t('about.title')}
        description={t('about.bio')}
      />

      <dl className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2">
        {itemIds.map((id, index) => (
          <AboutCard key={id} id={id} delay={index * 90} />
        ))}
      </dl>
    </Section>
  )
}
