export default function ProjectCard({ project }) {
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
        {project.status && (
          <span className="shrink-0 rounded-full border border-accent/40 bg-accent-dim px-3 py-1 font-mono text-xs text-accent">
            {project.status}
          </span>
        )}
      </div>

      <p className="mt-3 flex-1 text-sm text-text-muted">{project.description}</p>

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

      <span className="mt-5 font-mono text-sm text-accent">Ver no GitHub →</span>
    </a>
  )
}
