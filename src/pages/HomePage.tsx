import { Github } from 'lucide-react'
import { useEffect } from 'react'
import { useOutletContext } from 'react-router-dom'
import ProjectCard from '../components/ProjectCard'
import { career, skillGroups } from '../data/profile'
import { projects, type Locale } from '../data/projects'
import { copy } from '../i18n/copy'

export default function HomePage() {
  const locale = useOutletContext<Locale>()
  const text = copy[locale]

  useEffect(() => {
    document.title =
      locale === 'fr'
        ? 'Arthur Mata — Ingénieur logiciel'
        : 'Arthur Mata — Software Engineer'
  }, [locale])

  return (
    <main id="main-content" tabIndex={-1}>
      <section className="profile-section">
        <div className="section-shell profile-content">
          <h1>{text.presentation.name}</h1>
          <p className="profile-role">{text.presentation.role}</p>
          <p className="profile-specialties">{text.presentation.specialties}</p>
          <p>{text.presentation.education}</p>
          <p>{text.presentation.currentRole}</p>
          <p>{text.presentation.portfolioDescription}</p>
        </div>
      </section>

      <section id="professional-work" className="content-section work-section">
        <div className="section-shell">
          <h2>{text.sections.professionalWork}</h2>
          <div className="project-grid grid grid-cols-1 gap-[17px] md:grid-cols-2 lg:grid-cols-3">
            {projects.filter((project) => project.section === 'professional').map((project) => (
              <ProjectCard key={project.slug} project={project} locale={locale} />
            ))}
          </div>
        </div>
      </section>

      <section id="academic-projects" className="content-section work-section academic-section">
        <div className="section-shell">
          <h2>{text.sections.academicProjects}</h2>
          <div className="project-grid grid grid-cols-1 gap-[17px] md:grid-cols-2 lg:grid-cols-3">
            {projects.filter((project) => project.section === 'academic').map((project) => (
              <ProjectCard key={project.slug} project={project} locale={locale} />
            ))}
          </div>
        </div>
      </section>

      <section id="journey" className="content-section journey-section">
        <div className="section-shell journey-layout">
          <h2>{text.sections.journey}</h2>
          <ol className="career-list">
            {career.map((entry) => (
              <li className="career-entry" key={`${entry.organization}-${entry.period[locale]}`}>
                <span className="career-period">{entry.period[locale]}</span>
                <div className="career-description">
                  <h3>{entry.organization}</h3>
                  <p>{entry.role[locale]}</p>
                </div>
                <span className={`career-kind career-kind-${entry.kind}`}>
                  {entry.kind === 'education'
                    ? locale === 'fr'
                      ? 'Formation'
                      : 'Education'
                    : locale === 'fr'
                      ? 'Expérience'
                      : 'Experience'}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="skills" className="content-section skills-section">
        <div className="section-shell">
          <h2>{text.sections.skills}</h2>
          <div className="skill-groups grid grid-cols-1 gap-[25px] sm:grid-cols-2 sm:gap-x-12 sm:gap-y-[35px]">
            {skillGroups.map((group) => (
              <section className="skill-group" key={group.title.fr}>
                <h3>{group.title[locale]}</h3>
                <ul className="skill-list">
                  {group.items.map((skill) => <li key={skill}>{skill}</li>)}
                </ul>
              </section>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="contact-section">
        <div className="section-shell contact-layout">
          <div>
            <h2>{text.sections.contact}</h2>
          </div>
          <a className="contact-link" href="https://github.com/Alutulu" target="_blank" rel="noreferrer">
            <Github size={17} aria-hidden="true" />
            <span>GitHub</span>
          </a>
        </div>
      </section>
    </main>
  )
}