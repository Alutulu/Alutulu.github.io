import { ArrowLeft } from 'lucide-react'
import { useEffect } from 'react'
import { Link, useOutletContext } from 'react-router-dom'
import type { Locale } from '../data/projects'
import { copy } from '../i18n/copy'

export default function NotFoundPage() {
  const locale = useOutletContext<Locale>()
  const text = copy[locale].notFound

  useEffect(() => {
    document.title = `${text.title} — Arthur Mata`
  }, [text.title])

  return (
    <main id="main-content" className="not-found-page" tabIndex={-1}>
      <div className="not-found-inner">
        <h1>{text.title}</h1>
        <p>{text.introduction}</p>
        <Link className="button button-primary" to={`/${locale}`}>
          <ArrowLeft size={17} aria-hidden="true" />
          <span>{text.action}</span>
        </Link>
      </div>
    </main>
  )
}