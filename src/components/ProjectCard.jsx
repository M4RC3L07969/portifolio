import { useTranslation } from 'react-i18next'
import { FiArrowUpRight } from 'react-icons/fi'
import { cn } from '@/lib/utils'

export default function ProjectCard({ project }) {
  const { t } = useTranslation()

  return (
    <a
      href={project.url}
      target="_blank"
      rel="noreferrer noopener"
      aria-label={t('projects.cardLabel', { name: project.name })}
      className={cn(
        'group border-border bg-surface hover:border-accent hover:bg-surface-hover hover:shadow-accent-dim flex flex-col rounded-xl border p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg',
        project.featured && 'md:col-span-2',
      )}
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
    </a>
  )
}
