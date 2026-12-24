import type { ReactNode } from 'react'
import { useRouter } from './router/router-context'
import type { Route } from './router/routes'
import { SEO } from './components/SEO'
import { PageShell } from './components/PageShell'
import { HomePage } from './pages/HomePage'
import { ValuesPage } from './pages/ValuesPage'
import { TechPage } from './pages/TechPage'
import { NotFoundPage } from './pages/NotFoundPage'

function renderPage(route: Exclude<Route, '/'> | null): ReactNode {
  switch (route) {
    case '/values':
      return <ValuesPage />
    case '/tech':
      return <TechPage />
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
        <PageShell>{renderPage(route)}</PageShell>
      )}
    </>
  )
}
