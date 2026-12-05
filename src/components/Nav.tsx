import { useState } from 'react'
import { motion, useMotionValueEvent, useScroll } from 'motion/react'
import { ArrowUpRight, Languages } from 'lucide-react'
import { useLanguage } from '../i18n/language-context'
import { Link } from '../router/Link'
import { resolveRoute, splitHref } from '../router/routes'
import { useRouter } from '../router/router-context'
import { Logo } from './Logo'

export function Nav() {
  const { t, toggle } = useLanguage()
  const { route } = useRouter()
  const [scrolled, setScrolled] = useState(false)
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, 'change', (value) => {
    setScrolled(value > 24)
  })

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
      // Solid cream and one hairline once the page scrolls under it. At the top it sits on the page.
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? 'border-b border-ink/10 bg-cream'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav
        aria-label={t.nav.label}
        className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3 sm:px-6"
      >
        <Link
          to="/"
          className="rounded-site px-1 py-0.5 transition-opacity hover:opacity-70"
        >
          <Logo />
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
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
                  className={`rounded-site px-3 py-2 text-sm font-medium transition-colors hover:bg-ink/5 hover:text-ink ${
                    current ? 'bg-ink/5 text-ink' : 'text-ink-700'
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            )
          })}
        </ul>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={toggle}
            aria-label={t.nav.switchToLabel}
            className="flex items-center gap-1.5 rounded-site px-2.5 py-2 text-ink-700 transition-colors hover:bg-ink/5 hover:text-ink"
          >
            <Languages size={15} strokeWidth={2} aria-hidden="true" />
            <span className="label-mono text-[0.7rem]">{t.nav.switchTo}</span>
          </button>

          <Link
            to="/#contact"
            className="group flex items-center gap-1 rounded-site bg-ink px-3.5 py-2 text-sm font-semibold text-cream transition-colors hover:bg-ink-700"
          >
            {t.nav.contact}
            <ArrowUpRight
              size={15}
              strokeWidth={2.2}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </div>
      </nav>
    </motion.header>
  )
}
