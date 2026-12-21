import { useLanguage } from '../../i18n/language-context'
import { Link } from '../../router/Link'
import { ArrowUpRightIcon } from '../Brand'

export function PagesTeaser() {
  const { t } = useLanguage()
  const cards = [
    { id: 'values', to: '/values', card: t.teaser.values },
    { id: 'tech', to: '/tech', card: t.teaser.tech },
  ] as const

  return (
    <section className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:pb-10">
      <div className="mt-10 border-t border-ink/10 pt-2 lg:grid lg:grid-cols-2 lg:gap-16 lg:pt-10">
        {cards.map(({ id, to, card }, index) => (
          <div
            key={to}
            id={id}
            className={`scroll-mt-28 py-6 lg:py-0 ${
              index === 0 ? 'border-b border-ink/10 lg:border-b-0' : ''
            }`}
          >
            <h2 className="text-2xl font-bold tracking-[-0.025em] text-ink lg:text-3xl lg:leading-tight">
              {card.title}
            </h2>
            <p className="mt-2 text-copy-sm leading-relaxed text-ink-700 lg:mt-3 lg:max-w-[420px] lg:text-lead-sm">
              {card.body}
            </p>
            <Link
              to={to}
              className="group mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-lime-800 lg:mt-6 lg:text-small"
            >
              {card.cta}
              <ArrowUpRightIcon size={16} />
            </Link>
          </div>
        ))}
      </div>
    </section>
  )
}
