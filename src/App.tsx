import type { ReactNode } from 'react'
import { useLanguage } from './i18n/language-context'
import { useRouter } from './router/router-context'
import type { Route } from './router/routes'
import { SEO } from './components/SEO'
import { Nav } from './components/Nav'
import { Footer } from './components/sections/Footer'
import { HomePage } from './pages/HomePage'
import { ValuesPage } from './pages/ValuesPage'
import { TechPage } from './pages/TechPage'
import { NotFoundPage } from './pages/NotFoundPage'

function renderPage(route: Route | null): ReactNode {
  switch (route) {
    case '/':
      return <HomePage />
    case '/values':
      return <ValuesPage />
    case '/tech':
      return <TechPage />
    case null:
      return <NotFoundPage />
  }
}

export default function App() {
  const { t } = useLanguage()
  const { route } = useRouter()

  return (
    <>
      <SEO />

      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-100 focus:rounded-site focus:bg-ink focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-cream"
      >
        {t.nav.skipToContent}
      </a>

      <Nav />

      {/* tabIndex -1: the router moves focus here on every page change. */}
      <main id="main" tabIndex={-1} className="focus:outline-none">
        {renderPage(route)}
      </main>

      <Footer />
    </>
  )
}
