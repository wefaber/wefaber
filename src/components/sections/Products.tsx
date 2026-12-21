import { ArrowUpRight } from 'lucide-react'
import { useLanguage } from '../../i18n/language-context'
import { products, type Product } from '../../content/products'
import { SectionHeader } from '../SectionHeader'
import { Reveal, RevealGroup, RevealItem } from '../motion/Reveal'
import { HiveStrip } from '../hive/HiveStrip'
import { DIVIDER } from '../hive/lattices'

type Visible = Product & { readonly status: 'live' | 'beta' }

/** Only public states render. 'poc' and 'internal' never reach the page. */
function isVisible(product: Product): product is Visible {
  return product.status === 'live' || product.status === 'beta'
}

function StatusChip({ status }: { status: 'live' | 'beta' }) {
  const { t } = useLanguage()
  return (
    <span
      className={`label-mono shrink-0 rounded-site px-2 py-1 ${
        status === 'live'
          ? 'bg-lime text-ink'
          : 'border border-ink/20 text-ink-700'
      }`}
    >
      {t.products.status[status]}
    </span>
  )
}

function OpenLink({
  product,
  variant,
}: {
  product: Product
  variant: 'button' | 'text'
}) {
  const { t } = useLanguage()
  const base =
    'group inline-flex items-center gap-1.5 text-sm font-semibold transition-colors'
  const style =
    variant === 'button'
      ? 'rounded-site bg-ink px-5 py-3 text-cream hover:bg-ink-700'
      : 'text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink'
  return (
    <a
      href={product.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} ${style}`}
    >
      {t.products.open} {product.name}
      <span className="sr-only"> {t.products.newTab}</span>
      <ArrowUpRight
        size={16}
        strokeWidth={2.2}
        aria-hidden="true"
        className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />
    </a>
  )
}

/** One row of a hairline list: name and status, one line of summary, the link. */
function ProductRow({ product, large }: { product: Visible; large: boolean }) {
  const { lang } = useLanguage()
  return (
    <div className="grid gap-3 sm:grid-cols-[13rem_1fr_auto] sm:items-baseline sm:gap-8">
      <div className="flex items-center gap-3">
        <span
          className={`font-semibold text-ink ${large ? 'text-xl' : 'text-base'}`}
        >
          {product.name}
        </span>
        <StatusChip status={product.status} />
      </div>
      <p className="text-[0.95rem] leading-relaxed text-ink-700 sm:text-base">
        {product.summary[lang]}
      </p>
      <OpenLink product={product} variant="text" />
    </div>
  )
}

export function Products() {
  const { t, lang } = useLanguage()
  const visible = products.filter(isVisible)
  const jobit = visible.find((p) => p.slug === 'jobit')
  const others = visible.filter(
    (p) => p.category === 'product' && p.slug !== 'jobit',
  )
  const tools = visible.filter((p) => p.category === 'tool')

  return (
    <section
      id="products"
      className="mx-auto max-w-6xl scroll-mt-24 px-5 sm:px-6"
    >
      <SectionHeader heading={t.products.heading} intro={t.products.intro} />

      {jobit && (
        <Reveal className="mt-14 grid gap-10 border-t border-ink/10 pt-10 sm:mt-16 md:grid-cols-[1fr_1fr] md:gap-16 md:pt-12">
          <div>
            <div className="flex flex-wrap items-center gap-4">
              <h3 className="text-3xl font-bold tracking-[-0.025em] text-ink sm:text-4xl">
                {jobit.name}
              </h3>
              <StatusChip status={jobit.status} />
            </div>
            <p className="mt-4 max-w-md text-base leading-relaxed text-ink-700 sm:text-lg">
              {jobit.summary[lang]}
            </p>
            <div className="mt-8">
              <OpenLink product={jobit} variant="button" />
            </div>
          </div>

          <ul>
            {t.products.jobit.facts.map((fact) => (
              <li
                key={fact}
                className="border-b border-ink/10 py-4 text-[0.95rem] leading-relaxed text-ink first:pt-0 sm:text-base"
              >
                {fact}
              </li>
            ))}
          </ul>
        </Reveal>
      )}

      {others.length > 0 && (
        <RevealGroup as="ul" className="mt-16 sm:mt-20">
          {others.map((product) => (
            <RevealItem
              as="li"
              key={product.slug}
              className="border-t border-ink/10 py-6 last:border-b"
            >
              <ProductRow product={product} large />
            </RevealItem>
          ))}
        </RevealGroup>
      )}

      {others.length > 0 && tools.length > 0 && (
        <HiveStrip
          lattice={DIVIDER}
          anim="row"
          seed={11}
          className="my-4 sm:my-1"
        />
      )}

      {tools.length > 0 && (
        <div className={others.length > 0 ? '' : 'mt-16 sm:mt-20'}>
          <h3 className="text-lg font-bold tracking-[-0.015em] text-ink">
            {t.products.toolsHeading}
          </h3>
          <RevealGroup as="ul" className="mt-5">
            {tools.map((tool) => (
              <RevealItem
                key={tool.slug}
                as="li"
                className="border-t border-ink/10 py-4 last:border-b"
              >
                <ProductRow product={tool} large={false} />
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      )}
    </section>
  )
}
