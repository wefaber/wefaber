import type { ReactNode } from 'react'
import { useRouter } from './router/router-context'
import type { Route } from './router/routes'
import { SEO } from './components/SEO'
import { PageTransition } from './components/PageTransition'
import { BrandShell } from './components/brand/BrandShell'
import { HomePage } from './pages/HomePage'
import { ValuesPage } from './pages/ValuesPage'
import { TechPage } from './pages/TechPage'
import { DesignPage } from './pages/DesignPage'
import { PressPage } from './pages/PressPage'
import { InvestorsPage } from './pages/InvestorsPage'
import { ContactPage } from './pages/ContactPage'
import { ChangelogPage } from './pages/ChangelogPage'
import { NotFoundPage } from './pages/NotFoundPage'

function renderPage(route: Exclude<Route, '/'> | null): ReactNode {
  switch (route) {
    case '/values':
      return <ValuesPage />
    case '/tech':
      return <TechPage />
    case '/design':
      return <DesignPage />
    case '/press':
      return <PressPage />
    case '/investors':
      return <InvestorsPage />
    case '/contacto':
      return <ContactPage />
    case '/changelog':
      return <ChangelogPage />
    case null:
      return <NotFoundPage />
  }
}

export default function App() {
  const { route } = useRouter()

  return (
    <>
      <SEO />
      {route === '/' ? (
        <HomePage />
      ) : (
        <BrandShell route={route}>{renderPage(route)}</BrandShell>
      )}
      <PageTransition />
    </>
  )
}
