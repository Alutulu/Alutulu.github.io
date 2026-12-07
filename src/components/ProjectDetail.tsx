import { ArrowLeft, ArrowUpRight, Github } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Locale, Project } from '../data/projects'
import { copy } from '../i18n/copy'
import MediaViewer from './MediaViewer'

type ProjectDetailProps = {
  project: Project
  locale: Locale
}

export default function ProjectDetail({ project, locale }: ProjectDetailProps) {
  const text = copy[locale].projectDetail
  const sectionId = project.section === 'professional' ? 'professional-work' : 'academic-projects'
  const backLabel = project.section === 'professional'
    ? text.backProfessional
    : text.backAcademic

  return (
    <main id="main-content" className="project-page" tabIndex={-1}>
      <div className="project-page-shell">
        <Link className="back-link" to={`/${locale}#${sectionId}`}>
          <ArrowLeft size={16} aria-hidden="true" />
          <span>{backLabel}</span>
        </Link>

        <header className="project-page-heading">
          <div className="project-detail-meta">
            <span>{text[project.section]}</span>
            <span>{project.organization}</span>
            {project.period && <span>{project.period[locale]}</span>}
          </div>
          <h1>{project.title[locale]}</h1>
          <p className="project-subtitle">{project.subtitle[locale]}</p>
          <p className="project-detail-summary">{project.summary[locale]}</p>
        </header>

        <div className="project-detail-content">
          {project.details.map((detail) => (
            <section className="project-detail-section" key={detail.heading[locale]}>
              <h2>{detail.heading[locale]}</h2>
              <p>{detail.body[locale]}</p>
            </section>
          ))}

          <section className="project-technology-section" aria-labelledby="technology-heading">
            <h2 id="technology-heading">{text.technologies}</h2>
            <ul className="technology-list technology-list-detail">
              {project.technologies.map((technology) => (
                <li key={technology[locale]}>{technology[locale]}</li>
              ))}
            </ul>
          </section>

          {project.repositoryUrl && (
            <a
              className="repository-link"
              href={project.repositoryUrl}
              target="_blank"
              rel="noreferrer"
            >
              <Github size={16} aria-hidden="true" />
              <span>{text.repository}</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          )}

          {project.media && project.media.length > 0 && (
            <section className="project-gallery" aria-label={text.media}>
              {project.media.map((media) => (
                <MediaViewer key={media.src} media={media} locale={locale} variant="gallery" />
              ))}
            </section>
          )}
        </div>

        <Link className="back-link project-bottom-link" to={`/${locale}#${sectionId}`}>
          <ArrowLeft size={16} aria-hidden="true" />
          <span>{backLabel}</span>
        </Link>
      </div>
    </main>
  )
}