export default function SectionHeading({ id, eyebrow, title, description }) {
  return (
    <div className="max-w-3xl">
      <p className="text-accent font-mono text-sm font-medium tracking-[0.2em]">{eyebrow}</p>
      <h2 id={id} className="text-text mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
        {title}
      </h2>
      {description && <p className="text-text-muted mt-5 text-lg leading-relaxed">{description}</p>}
    </div>
  )
}
