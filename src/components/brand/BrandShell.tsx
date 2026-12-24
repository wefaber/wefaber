/**
 * The frame of every page but the home, built from the home's: wordmark and pill controls, one
 * panel with the home's type and palette, and the home footer joined under it.
 */
import type { ReactNode } from 'react'
import { site } from '../../config/site'
import { useLanguage } from '../../i18n/language-context'
import { Link } from '../../router/Link'
import { SHELL_ROUTES, type Route } from '../../router/routes'
import { Backers } from '../Backers'
import { HomeFooter } from '../home/HomeFooter'
import { SiteMenu } from '../SiteMenu'
import { useTheme } from '../home/theme'
import '../home/home.css'
import './brand.css'
import './content.css'

type PageRoute = Exclude<Route, '/'>

function Header({
  route,
  theme,
}: {
  route: PageRoute | null
  theme: ReturnType<typeof useTheme>
}) {
  const { t, toggle } = useLanguage()
  const brand = SHELL_ROUTES.some((to) => to === route)

  return (
    <header className="brand-header">
      <a className="brand-mark" href="/">
        {site.name}
      </a>
      <nav
        className="brand-pages"
        aria-label={brand ? t.brand.subnavLabel : t.nav.label}
      >
        {brand
          ? SHELL_ROUTES.filter((to) => to !== '/changelog').map((to) => (
              <a
                key={to}
                href={`${to}/`}
                aria-current={to === route ? 'page' : undefined}
              >
                {t.pages[to].eyebrow}
              </a>
            ))
          : t.nav.links.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                aria-current={link.href === route ? 'page' : undefined}
              >
                {link.label}
              </Link>
            ))}
      </nav>
      <div className="brand-controls">
        <button
          type="button"
          onClick={theme[1]}
          aria-label={t.home.theme}
          title={t.home.theme}
        >
          ◐
        </button>
        <button
          type="button"
          onClick={toggle}
          aria-label={t.nav.switchToLabel}
          title={t.nav.switchToLabel}
        >
          {t.nav.switchTo}
        </button>
        <SiteMenu />
      </div>
    </header>
  )
}

export function BrandShell({
  route,
  children,
}: {
  route: PageRoute | null
  children: ReactNode
}) {
  const { t } = useLanguage()
  const theme = useTheme()
  const page = route ? t.pages[route] : t.notFound
  const backed = route === '/values' || route === '/tech'

  return (
    // data-ready: the home hides its parts until the engine has placed them.
    <div className="mh mh-page" data-theme={theme[0]} data-ready="">
      <a className="mh-jump" href="#main">
        {t.nav.skipToContent}
      </a>
      {/* At least one screen: the footer only opens on scroll. */}
      <div className="brand-page">
        <Header route={route} theme={theme} />
        <main id="main" tabIndex={-1}>
          <div className="brand-title">
            <h1>{page.heading}</h1>
            <p>{'lede' in page ? page.lede : page.body}</p>
            {backed && <Backers />}
          </div>
          <div className="brand-panel">{children}</div>
        </main>
      </div>
      <HomeFooter />
    </div>
  )
}
