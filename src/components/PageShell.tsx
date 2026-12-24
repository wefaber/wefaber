/** The shell of every route but the home: the home's header pills, colours and footer. */
import type { ReactNode } from 'react'
import { site } from '../config/site'
import { useLanguage } from '../i18n/language-context'
import { Link } from '../router/Link'
import { useRouter } from '../router/router-context'
import { resolveRoute, splitHref } from '../router/routes'
import { HomeFooter } from './home/HomeFooter'
import { useTheme } from './theme'
import './home/home.css'
import './pages.css'

export function PageShell({ children }: { children: ReactNode }) {
  const { t, toggle } = useLanguage()
  const { route } = useRouter()
  const [theme, toggleTheme] = useTheme()

  return (
    <div className="pg" data-theme={theme}>
      <header className="pg-header">
        <a className="mh-jump" href="#main">
          {t.nav.skipToContent}
        </a>
        <a className="pg-mark" href="/">
          {site.name}
        </a>
        <nav className="pg-nav" aria-label={t.nav.label}>
          {t.nav.links.map((link) => {
            const target = splitHref(link.href)
            const current =
              target.hash === '' && resolveRoute(target.pathname) === route
            return (
              <Link
                key={link.href}
                to={link.href}
                aria-current={current ? 'page' : undefined}
              >
                {link.label}
              </Link>
            )
          })}
        </nav>
        <button
          className="pg-round"
          type="button"
          onClick={toggleTheme}
          aria-label={t.home.theme}
          title={t.home.theme}
        >
          ◐
        </button>
        <button
          className="pg-round pg-round--lang"
          type="button"
          onClick={toggle}
          aria-label={t.nav.switchToLabel}
          title={t.nav.switchToLabel}
        >
          {t.nav.switchTo}
        </button>
      </header>

      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <HomeFooter />
      <a className="pg-top" href="#main" aria-label={t.nav.backToTop}>
        ↑
      </a>
    </div>
  )
}
