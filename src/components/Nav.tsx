import { useLanguage } from '../i18n/language-context'
import { products } from '../content/products'
import { Link } from '../router/Link'
import { resolveRoute, splitHref } from '../router/routes'
import { useRouter } from '../router/router-context'
import { Logo } from './Logo'

/** The one fixed, opaque bar on the page's .wrap: logo left, words middle, one filled button right. */
export function Nav() {
  const { t, toggle, lang } = useLanguage()
  const { route } = useRouter()
  const jobit = products.find((p) => p.slug === 'jobit')

  return (
    <header className="nav">
      <div className="wrap nav__bar">
        <a className="skip-link" href="#main">
          {t.nav.skipToContent}
        </a>

        <Link to="/" className="nav__logo">
          <Logo />
        </Link>

        <nav className="nav__links" aria-label={t.nav.label}>
          {t.nav.links.map((link) => {
            const target = splitHref(link.href)
            // A route link is the page you are on; anchors on the home page are not pages of their own.
            const current =
              target.hash === '' &&
              route !== null &&
              resolveRoute(target.pathname) === route
            return (
              <div className="nav__item" key={link.href}>
                <Link
                  to={link.href}
                  className="nav__link"
                  aria-current={current ? 'page' : undefined}
                >
                  {link.label}
                </Link>
              </div>
            )
          })}
        </nav>

        <div className="nav__actions">
          <button
            type="button"
            className="nav__link nav__lang"
            onClick={toggle}
            aria-pressed={lang === 'es'}
            aria-label={t.nav.switchToLabel}
            title={t.nav.switchToLabel}
          >
            {t.nav.switchTo}
          </button>
          <Link to="/#contact" className="nav__link">
            {t.nav.contact}
          </Link>
          {jobit && (
            <a
              className="btn btn--primary"
              href={jobit.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t.hero.ctaPrimary}
            </a>
          )}
        </div>

        <button
          className="nav__toggle"
          type="button"
          aria-expanded="false"
          aria-label={t.nav.menu}
        >
          <svg width="44" height="44" viewBox="0 0 44 44" aria-hidden="true">
            <path
              d="M13 16h18M13 28h18"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>
    </header>
  )
}
