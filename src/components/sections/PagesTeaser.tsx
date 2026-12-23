import { ArrowUpRight } from 'lucide-react'
import { useLanguage } from '../../i18n/language-context'
import { Link } from '../../router/Link'
import { RevealGroup, RevealItem } from '../motion/Reveal'

/** Short pointers from the home page to the two deeper pages: a hairline list, not cards. */
export function PagesTeaser() {
  const { t } = useLanguage()
  const rows = [
    { to: '/values', card: t.teaser.values },
    { to: '/tech', card: t.teaser.tech },
  ] as const

  return (
    <section className="mx-auto max-w-6xl px-5 pb-4 sm:px-6">
      <RevealGroup as="ul" className="border-t border-ink/10">
        {rows.map(({ to, card }) => (
          <RevealItem as="li" key={to} className="border-b border-ink/10">
            <Link
              to={to}
              className="group grid gap-2 py-6 transition-colors sm:grid-cols-[13rem_1fr_auto] sm:items-baseline sm:gap-8"
            >
              <span className="text-xl font-bold tracking-[-0.02em] text-ink">
                {card.title}
              </span>
              <span className="text-[0.95rem] leading-relaxed text-ink-700 sm:text-base">
                {card.body}
              </span>
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-lime-800 group-hover:text-ink">
                {card.cta}
                <ArrowUpRight
                  size={16}
                  strokeWidth={2.2}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </span>
            </Link>
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  )
}
