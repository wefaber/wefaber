import { useEffect, useState } from 'react'
import { Earth, Menu, X } from 'runeicons-react'
import { useLanguage } from '../i18n/language-context'
import { Link } from '../router/Link'
import { resolveRoute, splitHref } from '../router/routes'
import { useRouter } from '../router/router-context'
import { ArrowUpRightIcon } from './Brand'
import { Logo } from './Logo'

/**
 * Floating nav. One solid cream surface with a hairline border, no glass:
 * full on desktop, compact with a menu panel below lg.
 */
export function Nav() {
  const { t, toggle } = useLanguage()
  const { route, pathname, hash } = useRouter()
  const [open, setOpen] = useState(false)

  // Closing on navigation keeps the panel from covering the new page.
  useEffect(() => {
    setOpen(false)
  }, [pathname, hash])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -bottom-5 backdrop-blur-[10px] [mask-image:linear-gradient(to_bottom,black_72%,transparent)] [-webkit-mask-image:linear-gradient(to_bottom,black_72%,transparent)] lg:hidden"
      />
      <nav
        aria-label={t.nav.label}
        className="relative mx-auto flex h-14 max-w-[1240px] items-center justify-between rounded-nav-sm border border-ink/10 bg-cream pr-1.5 pl-3 shadow-[0_12px_30px_-24px_rgba(13,15,6,0.45)] sm:h-[62px] sm:rounded-nav sm:pr-3 sm:pl-4"
      >
        <Link
          to="/"
          onClick={() => setOpen(false)}
          className="flex min-h-11 items-center gap-2.5 rounded-full"
        >
          <Logo />
        </Link>

        <ul className="hidden items-center gap-0.5 lg:flex">
          {t.nav.links.map((link) => {
            const target = splitHref(link.href)
            // Anchors on the home page are not a page of their own.
            const current =
              target.hash === '' &&
              route !== null &&
              resolveRoute(target.pathname) === route
            return (
              <li key={link.href}>
                <Link
                  to={link.href}
                  aria-current={current ? 'page' : undefined}
                  className={`inline-flex h-10 items-center rounded-full px-3.5 text-sm font-medium transition-colors duration-200 ${
                    current
                      ? 'bg-ink/[0.06] text-ink'
                      : 'text-ink-700 hover:bg-ink/[0.06] hover:text-ink'
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            )
          })}
        </ul>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={toggle}
            aria-label={t.nav.switchToLabel}
            className="hidden h-10 items-center gap-1.5 rounded-full px-3 text-ink-700 transition-colors duration-200 hover:bg-ink/[0.06] hover:text-ink lg:flex"
          >
            <span aria-hidden="true" className="inline-flex">
              <Earth size={16} />
            </span>
            <span className="label-mono">{t.nav.switchTo}</span>
          </button>

          <Link
            to="/#contact"
            className="group inline-flex h-11 items-center gap-1.5 rounded-full bg-ink px-4 text-meta leading-none font-semibold text-cream transition-colors duration-200 hover:bg-ink-700 sm:h-10 sm:px-5 sm:text-sm"
          >
            {t.nav.contact}
            <span className="hidden sm:inline-flex">
              <ArrowUpRightIcon size={15} />
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? t.nav.closeMenu : t.nav.menu}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="flex size-11 items-center justify-center rounded-full text-ink transition-colors duration-200 hover:bg-ink/[0.06] lg:hidden"
          >
            <span aria-hidden="true" className="inline-flex">
              {open ? <X size={20} /> : <Menu size={20} />}
            </span>
          </button>
        </div>
      </nav>

      {open && (
        <div
          id="mobile-menu"
          className="relative mx-auto mt-2 max-w-[1240px] rounded-nav-sm border border-ink/10 bg-cream p-2 shadow-[0_12px_30px_-24px_rgba(13,15,6,0.45)] lg:hidden"
        >
          <ul className="flex flex-col">
            {t.nav.links.map((link) => (
              <li key={link.href}>
                <Link
                  to={link.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-11 items-center rounded-full px-3.5 text-small font-medium text-ink-700 transition-colors duration-200 hover:bg-ink/[0.06] hover:text-ink"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-1 border-t border-ink/10 pt-1">
            <button
              type="button"
              onClick={() => {
                toggle()
                setOpen(false)
              }}
              aria-label={t.nav.switchToLabel}
              className="flex min-h-11 w-full items-center gap-2 rounded-full px-3.5 text-small font-medium text-ink-700 transition-colors duration-200 hover:bg-ink/[0.06] hover:text-ink"
            >
              <span aria-hidden="true" className="inline-flex">
                <Earth size={16} />
              </span>
              <span className="label-mono">{t.nav.switchTo}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  )
}
