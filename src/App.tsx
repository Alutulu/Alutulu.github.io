import { useEffect } from 'react'
import {
  Navigate,
  Outlet,
  Route,
  Routes,
  useLocation,
  useParams,
} from 'react-router-dom'
import SiteFooter from './components/SiteFooter'
import SiteHeader from './components/SiteHeader'
import type { Locale } from './data/projects'
import HomePage from './pages/HomePage'
import NotFoundPage from './pages/NotFoundPage'
import ProjectPage from './pages/ProjectPage'

function LocaleLayout() {
  const { locale: routeLocale } = useParams()
  const location = useLocation()
  const locale: Locale = routeLocale === 'en' ? 'en' : 'fr'

  useEffect(() => {
    document.documentElement.lang = locale
    if (location.hash) {
      const targetId = decodeURIComponent(location.hash.slice(1))
      document.getElementById(targetId)?.scrollIntoView({ block: 'start' })
    }
  }, [locale, location.hash])

  if (routeLocale !== 'fr' && routeLocale !== 'en') {
    return <Navigate to="/fr" replace />
  }

  return (
    <>
      <SiteHeader locale={locale} />
      <Outlet context={locale} />
      <SiteFooter locale={locale} />
    </>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/fr" replace />} />
      <Route path="/:locale" element={<LocaleLayout />}>
        <Route index element={<HomePage />} />
        <Route path="projects/:slug" element={<ProjectPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/fr" replace />} />
    </Routes>
  )
}