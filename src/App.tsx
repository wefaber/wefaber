import { useEffect, type ReactNode } from 'react'
import { useRouter } from './router/router-context'
import type { Route } from './router/routes'
import { SEO } from './components/SEO'
import { Nav } from './components/Nav'
import { Footer } from './components/sections/Footer'
import { HomePage } from './pages/HomePage'
import { ValuesPage } from './pages/ValuesPage'
import { TechPage } from './pages/TechPage'
import { DesignPage } from './pages/DesignPage'
import { PressPage } from './pages/PressPage'
import { InvestorsPage } from './pages/InvestorsPage'
import { ContactPage } from './pages/ContactPage'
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
    case null:
      return <NotFoundPage />
  }
}

/**
 * The page behaviour kit (public/assets, taste-skill): system.js wires the phone menu, the
 * moments and the ready flag; motion.js runs the hero entrance and the hover layer. Injected as
 * plain module scripts once the shell is in the document, so no bundler touches the kit files.
 */
let kitLoaded = false

function injectModule(src: string) {
  const script = document.createElement('script')
  script.type = 'module'
  script.src = src
  script.dataset.kit = 'true'
  document.body.appendChild(script)
}

function loadKit() {
  if (kitLoaded) return
  kitLoaded = true
  injectModule('/assets/system.js')
  injectModule('/assets/motion/motion.js')
}

export default function App() {
  const { route } = useRouter()

  // The home is its own shell; the kit only drives the inner pages.
  const home = route === '/'
  useEffect(() => {
    if (!home) loadKit()
  }, [home])

  if (home)
    return (
      <>
        <SEO />
        <HomePage />
      </>
    )

  return (
    <>
      <SEO />
      <Nav />

      {/* tabIndex -1: the router moves focus here on every page change. */}
      <main id="main" tabIndex={-1}>
        {renderPage(route)}
      </main>

      <Footer />
    </>
  )
}
