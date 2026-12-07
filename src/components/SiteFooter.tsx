import { ArrowUpRight, Github } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Locale } from '../data/projects'
import { copy } from '../i18n/copy'

type SiteFooterProps = {
  locale: Locale
}

export default function SiteFooter({ locale }: SiteFooterProps) {
  const text = copy[locale]

  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <Link className="footer-brand" to={`/${locale}`}>
          <strong>Arthur Mata</strong>
        </Link>
        <a
          className="footer-github"
          href="https://github.com/Alutulu"
          target="_blank"
          rel="noreferrer"
        >
          <Github size={17} aria-hidden="true" />
          <span>{text.footer.github}</span>
          <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      </div>
    </footer>
  )
}