import { useTranslation } from 'react-i18next'
import { FiArrowUpRight } from 'react-icons/fi'
import SpotlightCard from '@/components/ui/SpotlightCard'
import { useReveal } from '@/hooks/useInView'
import { cn } from '@/lib/utils'

export default function ProjectCard({ project, index = 0 }) {
  const { t } = useTranslation()

  return (
    <div {...useReveal(index * 90)} className={cn(project.featured && 'md:col-span-2')}>
      <SpotlightCard
        as="a"
        href={project.url}
        target="_blank"
        rel="noreferrer noopener"
        aria-label={t('projects.cardLabel', { name: project.name })}
        className="group border-border bg-surface hover:border-accent flex h-full flex-col rounded-xl border p-6 transition-[transform,border-color] duration-200 hover:-translate-y-1"
      >
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-text group-hover:text-accent font-mono text-lg font-semibold transition-colors">
            {project.name}
          </h3>
          {project.statusKey && (
            <span className="border-accent/40 bg-accent-dim text-accent shrink-0 rounded-full border px-3 py-1 font-mono text-xs">
              {t(`projects.status.${project.statusKey}`)}
            </span>
          )}
        </div>

        <p className="text-text-muted mt-3 flex-1 leading-relaxed">
          {t(`projects.items.${project.id}.description`)}
        </p>

        <ul className="mt-5 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="border-border-strong text-text-muted rounded-md border px-2.5 py-1 font-mono text-xs"
            >
              {tag}
            </li>
          ))}
        </ul>

        <span className="text-accent mt-6 inline-flex items-center gap-1.5 font-mono text-sm">
          {t('projects.viewOnGitHub')}
          <FiArrowUpRight className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </SpotlightCard>
    </div>
  )
}
