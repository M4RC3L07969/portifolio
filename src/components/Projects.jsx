import { useTranslation } from 'react-i18next'
import ProjectCard from '@/components/ProjectCard'
import Section from '@/components/ui/Section'
import SectionHeading from '@/components/ui/SectionHeading'
import { projects } from '@/data/projects'

export default function Projects() {
  const { t } = useTranslation()

  return (
    <Section id="projects">
      <SectionHeading
        id="projects-title"
        eyebrow={t('projects.eyebrow')}
        title={t('projects.title')}
        description={t('projects.description')}
      />

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </Section>
  )
}
