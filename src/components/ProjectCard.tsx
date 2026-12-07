import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Locale, Project } from '../data/projects'
import { copy } from '../i18n/copy'
import MediaViewer from './MediaViewer'

type ProjectCardProps = {
  project: Project
  locale: Locale
}

export default function ProjectCard({ project, locale }: ProjectCardProps) {
  return (
    <article className="project-card">
      {project.media?.[0] && (
        <MediaViewer media={project.media[0]} locale={locale} variant="card" />
      )}
      <Link className="project-card-link-shell" to={`/${locale}/projects/${project.slug}`}>
        <p className="project-subtitle">{project.subtitle[locale]}</p>
        <h3>{project.title[locale]}</h3>
        <p className="project-organization">
          {project.organization}
          {project.period && (
            <>
              <span aria-hidden="true"> · </span>
              {project.period[locale]}
            </>
          )}
        </p>
        <p className="project-summary">{project.summary[locale]}</p>
        <ul className="technology-list" aria-label={copy[locale].projectDetail.technologies}>
          {project.technologies.map((technology) => (
            <li key={technology[locale]}>{technology[locale]}</li>
          ))}
        </ul>
        <span className="project-card-action">
          <span>{copy[locale].projectDetail.viewProject}</span>
          <ArrowUpRight size={15} aria-hidden="true" />
        </span>
      </Link>
    </article>
  )
}