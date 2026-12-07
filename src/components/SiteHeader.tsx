import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { copy } from '../i18n/copy'
import type { Locale } from '../data/projects'
import LanguageSwitch from './LanguageSwitch'

type SiteHeaderProps = {
  locale: Locale
}

export default function SiteHeader({ locale }: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const text = copy[locale]
  const navItems = [
    { id: 'professional-work', label: text.navigation.professionalWork },
    { id: 'academic-projects', label: text.navigation.academicProjects },
    { id: 'journey', label: text.navigation.journey },
    { id: 'skills', label: text.navigation.skills },
    { id: 'contact', label: text.navigation.contact },
  ]

  function changeLanguage(nextLocale: Locale) {
    const nextPath = location.pathname.replace(
      /^\/(fr|en)(?=\/|$)/,
      `/${nextLocale}`,
    )
    navigate({ ...location, pathname: nextPath })
    setMenuOpen(false)
  }

  return (
    <>
      <Link
        className="skip-link"
        to={`${location.pathname}#main-content`}
        onClick={() => {
          setMenuOpen(false)
          document.getElementById('main-content')?.focus()
        }}
      >
        {text.navigation.skip}
      </Link>
      <header className="site-header">
        <div className="header-inner">
          <Link className="brand" to={`/${locale}`} onClick={() => setMenuOpen(false)}>
            <span className="brand-copy">
              <strong>Arthur Mata</strong>
            </span>
          </Link>

          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? text.navigation.closeMenu : text.navigation.openMenu}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
          </button>

          <nav
            id="primary-navigation"
            className={`primary-navigation${menuOpen ? ' is-open' : ''}`}
            aria-label={locale === 'fr' ? 'Navigation principale' : 'Main navigation'}
          >
            <div className="navigation-links">
              {navItems.map((item) => (
                <Link
                  key={item.id}
                  to={`/${locale}#${item.id}`}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </div>
            <LanguageSwitch
              locale={locale}
              label={text.navigation.language}
              onChange={changeLanguage}
            />
          </nav>
        </div>
      </header>
    </>
  )
}