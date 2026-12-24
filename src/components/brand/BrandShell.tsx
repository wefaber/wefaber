/**
 * The frame of the brand pages and the changelog, built from the home's: wordmark and pill controls, one
 * panel with the home's type and palette, and the home footer joined under it.
 */
import type { ReactNode } from 'react'
import { site } from '../../config/site'
import { useLanguage } from '../../i18n/language-context'
import { SHELL_ROUTES, type ShellRoute } from '../../router/routes'
import { HomeFooter } from '../home/HomeFooter'
import { useTheme } from '../home/theme'
import '../home/home.css'
import './brand.css'
import './content.css'

function Header({
  route,
  theme,
}: {
  route: ShellRoute
  theme: ReturnType<typeof useTheme>
}) {
  const { t, toggle } = useLanguage()

  return (
    <header className="brand-header">
      <a className="brand-mark" href="/">
        {site.name}
      </a>
      <nav className="brand-pages" aria-label={t.brand.subnavLabel}>
        {SHELL_ROUTES.filter((to) => to !== '/changelog').map((to) => (
          <a
            key={to}
            href={`${to}/`}
            aria-current={to === route ? 'page' : undefined}
          >
            {t.pages[to].eyebrow}
          </a>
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
      </div>
    </header>
  )
}

export function BrandShell({
  route,
  children,
}: {
  route: ShellRoute
  children: ReactNode
}) {
  const { t } = useLanguage()
  const theme = useTheme()
  const page = t.pages[route]

  return (
    // data-ready: the home hides its parts until the engine has placed them.
    <div className="mh mh-page" data-theme={theme[0]} data-ready="">
      <a className="mh-jump" href="#main">
        {t.nav.skipToContent}
      </a>
      <Header route={route} theme={theme} />
      <main id="main" tabIndex={-1}>
        <div className="brand-title">
          <h1>{page.heading}</h1>
          <p>{page.lede}</p>
        </div>
        <div className="brand-panel">{children}</div>
      </main>
      <HomeFooter />
    </div>
  )
}
