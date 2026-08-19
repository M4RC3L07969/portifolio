import { OrbitingCircles } from './ui/orbiting-circles'
import { techStack } from '../data/techStack'

// Inner → outer rings, item counts add up to techStack.length (3 + 5 + 7 = 15).
const rings = [
  { radius: 110, duration: 18, reverse: false, items: techStack.slice(0, 3) },
  { radius: 210, duration: 26, reverse: true, items: techStack.slice(3, 8) },
  { radius: 310, duration: 36, reverse: false, items: techStack.slice(8, 15) },
]

function OrbitIcon({ tech }) {
  return (
    <div className="group relative flex h-full w-full items-center justify-center">
      <tech.Icon className="text-2xl text-accent" aria-hidden="true" />
      <span className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md border border-border bg-surface px-2 py-1 font-mono text-xs text-text opacity-0 shadow-lg transition-opacity duration-150 group-hover:opacity-100">
        {tech.name}
      </span>
    </div>
  )
}

export default function TechStack() {
  return (
    <section id="tech-stack" className="py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-mono text-sm text-accent">02. My Tech Stack</h2>
        <p className="mt-4 max-w-2xl text-lg text-text-muted">
          Tecnologias que uso no dia a dia, de backend a banco de dados.
        </p>
      </div>

      {/* Desktop / tablet: orbital layout (Magic UI's OrbitingCircles) */}
      <div className="relative mx-auto mt-16 hidden h-[700px] w-[700px] items-center justify-center md:flex">
        <svg
          viewBox="-350 -350 700 700"
          className="pointer-events-none absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          {rings.map((ring) => (
            <circle
              key={ring.radius}
              cx="0"
              cy="0"
              r={ring.radius}
              fill="none"
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="1"
            />
          ))}
        </svg>

        <div className="absolute left-1/2 top-1/2 flex h-28 w-28 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-border bg-surface text-center">
          <span className="font-mono text-3xl font-bold text-text">{techStack.length}</span>
          <span className="font-mono text-[10px] tracking-wider text-text-muted">TECHS</span>
        </div>

        {rings.map((ring) => (
          <OrbitingCircles
            key={ring.radius}
            radius={ring.radius}
            duration={ring.duration}
            reverse={ring.reverse}
            iconSize={56}
            path={false}
            className="border border-border bg-surface shadow-lg transition-colors hover:z-10 hover:border-accent"
          >
            {ring.items.map((tech) => (
              <OrbitIcon key={tech.name} tech={tech} />
            ))}
          </OrbitingCircles>
        ))}
      </div>

      {/* Mobile: static grid fallback (an orbit doesn't fit a narrow screen legibly) */}
      <div className="mx-auto mt-12 grid max-w-md grid-cols-4 gap-3 px-4 sm:px-6 md:hidden">
        {techStack.map((tech) => (
          <div
            key={tech.name}
            className="flex flex-col items-center gap-2 rounded-lg border border-border bg-surface p-3"
          >
            <tech.Icon className="text-xl text-accent" aria-hidden="true" />
            <span className="text-center font-mono text-[10px] text-text-muted">
              {tech.name}
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}
