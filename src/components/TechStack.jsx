import { useTranslation } from 'react-i18next'
import { OrbitingCircles } from '@/components/ui/orbiting-circles'
import Reveal from '@/components/ui/Reveal'
import Section, { Container } from '@/components/ui/Section'
import SectionHeading from '@/components/ui/SectionHeading'
import { techStack } from '@/data/techStack'

const ringGeometry = [
  { radius: 110, duration: 18, reverse: false },
  { radius: 210, duration: 26, reverse: true },
  { radius: 310, duration: 36, reverse: false },
]

function splitAcrossRings(items, geometry) {
  const totalRadius = geometry.reduce((sum, ring) => sum + ring.radius, 0)
  const counts = geometry.map((ring) => Math.round((items.length * ring.radius) / totalRadius))
  const assigned = counts.reduce((sum, count) => sum + count, 0)
  counts[counts.length - 1] += items.length - assigned

  let offset = 0
  return geometry.map((ring, index) => {
    const ringItems = items.slice(offset, offset + counts[index])
    offset += counts[index]
    return { ...ring, items: ringItems }
  })
}

function splitInHalves(items) {
  const midpoint = Math.ceil(items.length / 2)
  return [items.slice(0, midpoint), items.slice(midpoint)]
}

const rings = splitAcrossRings(techStack, ringGeometry)
const marqueeRows = splitInHalves(techStack)

function OrbitIcon({ tech }) {
  return (
    <div className="group relative flex h-full w-full items-center justify-center">
      <tech.Icon className="text-accent text-2xl" />
      <span className="border-border-strong bg-surface text-text pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 rounded-md border px-2 py-1 font-mono text-xs whitespace-nowrap opacity-0 shadow-lg transition-opacity duration-150 group-hover:opacity-100">
        {tech.name}
      </span>
    </div>
  )
}

function MarqueeRow({ items, reverse }) {
  return (
    <div
      className={`animate-marquee flex w-max hover:[animation-play-state:paused] motion-reduce:animate-none ${reverse ? '[animation-direction:reverse]' : ''}`}
    >
      {[...items, ...items].map((tech, index) => (
        <div
          key={`${tech.name}-${index}`}
          className="border-border bg-surface mx-3 flex w-24 shrink-0 flex-col items-center gap-3 rounded-xl border px-4 py-5 sm:w-28"
        >
          <tech.Icon className="text-accent text-3xl sm:text-4xl" />
          <span className="text-text-muted font-mono text-xs">{tech.name}</span>
        </div>
      ))}
    </div>
  )
}

export default function TechStack() {
  const { t } = useTranslation()

  return (
    <Section id="tech-stack" bleed>
      <Container>
        <SectionHeading
          id="tech-stack-title"
          eyebrow={t('techStack.eyebrow')}
          title={t('techStack.title')}
          description={t('techStack.description')}
        />
      </Container>

      <ul className="sr-only" aria-label={t('techStack.listLabel')}>
        {techStack.map((tech) => (
          <li key={tech.name}>{tech.name}</li>
        ))}
      </ul>

      <Reveal
        aria-hidden="true"
        delay={120}
        className="mt-16 hidden h-[490px] md:block lg:h-[630px] xl:h-[700px]"
      >
        <div className="relative mx-auto flex h-[700px] w-[700px] origin-top scale-[0.7] items-center justify-center lg:scale-90 xl:scale-100">
          <svg
            viewBox="-350 -350 700 700"
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            {rings.map((ring) => (
              <circle
                key={ring.radius}
                cx="0"
                cy="0"
                r={ring.radius}
                fill="none"
                stroke="var(--color-border-strong)"
                strokeWidth="1"
              />
            ))}
          </svg>

          <div className="border-border-strong bg-surface absolute top-1/2 left-1/2 flex h-28 w-28 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border text-center">
            <span className="text-text font-mono text-3xl font-bold">{techStack.length}</span>
            <span className="text-text-muted font-mono text-[10px] tracking-[0.2em]">TECHS</span>
          </div>

          {rings.map((ring) => (
            <OrbitingCircles
              key={ring.radius}
              radius={ring.radius}
              duration={ring.duration}
              reverse={ring.reverse}
              iconSize={56}
              path={false}
              className="border-border-strong bg-surface hover:border-accent border shadow-lg transition-colors hover:z-10"
            >
              {ring.items.map((tech) => (
                <OrbitIcon key={tech.name} tech={tech} />
              ))}
            </OrbitingCircles>
          ))}
        </div>
      </Reveal>

      <Reveal
        aria-hidden="true"
        delay={120}
        className="relative mt-12 flex flex-col gap-4 overflow-hidden md:hidden"
      >
        <div className="from-bg pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r to-transparent sm:w-32" />
        <div className="from-bg pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l to-transparent sm:w-32" />

        {marqueeRows.map((items, index) => (
          <MarqueeRow key={index} items={items} reverse={index === 1} />
        ))}
      </Reveal>
    </Section>
  )
}
