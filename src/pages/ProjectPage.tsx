import { useEffect } from 'react'
import { useOutletContext, useParams } from 'react-router-dom'
import ProjectDetail from '../components/ProjectDetail'
import { findProject, type Locale } from '../data/projects'
import NotFoundPage from './NotFoundPage'

export default function ProjectPage() {
  const locale = useOutletContext<Locale>()
  const { slug } = useParams()
  const project = findProject(slug)

  useEffect(() => {
    if (project) {
      document.title = `${project.title[locale]} — Arthur Mata`
    }
  }, [locale, project])

  if (!project) {
    return <NotFoundPage />
  }

  return <ProjectDetail project={project} locale={locale} />
}