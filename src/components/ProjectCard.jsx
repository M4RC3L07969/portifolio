import { useTranslation } from 'react-i18next'

export default function ProjectCard({ project }) {
  const { t } = useTranslation()

  return (
    <a
      href={project.url}
      target="_blank"
      rel="noreferrer"
      className="group flex flex-col rounded-lg border border-border bg-surface p-6 transition-colors hover:border-accent"
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-mono text-lg font-semibold text-text group-hover:text-accent">
          {project.name}
        </h3>
        {project.statusKey && (
          <span className="shrink-0 rounded-full border border-accent/40 bg-accent-dim px-3 py-1 font-mono text-xs text-accent">
            {t(`projects.status.${project.statusKey}`)}
          </span>
        )}
      </div>

      <p className="mt-3 flex-1 text-sm text-text-muted">
        {t(`projects.items.${project.id}.description`)}
      </p>

      <ul className="mt-5 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <li
            key={tag}
            className="rounded-md border border-border px-2.5 py-1 font-mono text-xs text-text-muted"
          >
            {tag}
          </li>
        ))}
      </ul>

      <span className="mt-5 font-mono text-sm text-accent">
        {t('projects.viewOnGitHub')}
      </span>
    </a>
  )
}
