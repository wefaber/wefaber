/**
 * The site's page menu: the pages that are not a scroll section of the home (press, brand,
 * design, changelog, values, tech, investors, contact), reachable from the header on every page.
 */
import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { site } from '../config/site'
import { useLanguage } from '../i18n/language-context'
import { hashScreen } from './home/screens'

export function SiteMenu({
  className,
  onGo,
}: {
  className?: string
  /** On the home, a hash link moves the scroll instead of loading the page again. */
  onGo?: (screen: number) => void
}) {
  const { t } = useLanguage()
  const [open, setOpen] = useState(false)
  const button = useRef<HTMLButtonElement>(null)
  const close = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const root = document.documentElement
    const overflow = root.style.overflow
    const trigger = button.current
    root.style.overflow = 'hidden'
    close.current?.focus()
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      root.style.overflow = overflow
      if (trigger?.isConnected) trigger.focus()
    }
  }, [open])

  function follow(event: MouseEvent<HTMLAnchorElement>, href: string) {
    if (!onGo || !href.startsWith('/#')) return
    const screen = hashScreen(href.slice(1))
    if (screen === null) return
    event.preventDefault()
    setOpen(false)
    onGo(screen)
  }

  return (
    <>
      <button
        ref={button}
        type="button"
        className={className}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label={t.nav.menu}
        title={t.nav.menu}
        onClick={() => setOpen(true)}
      >
        <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
          <path
            d="M2 5.5h14M2 12.5h14"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      </button>
      {open && (
        <div
          className="mh-menu"
          id="site-menu"
          role="dialog"
          aria-modal="true"
          aria-labelledby="site-menu-title"
        >
          <div className="mh-menu__bar">
            <h2 id="site-menu-title">{site.name}</h2>
            <button
              ref={close}
              type="button"
              className="mh-menu__close"
              aria-label={t.nav.close}
              title={t.nav.close}
              onClick={() => setOpen(false)}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 18 18"
                aria-hidden="true"
              >
                <path
                  d="M3.5 3.5l11 11M14.5 3.5l-11 11"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>
          <nav className="mh-menu__groups" aria-label={t.footer.sitemapLabel}>
            {t.footer.groups.map((group) => (
              <div key={group.label}>
                <h3>{group.label}</h3>
                <ul>
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        onClick={(event) => follow(event, link.href)}
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
      )}
    </>
  )
}
