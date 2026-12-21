import { useLanguage } from '../../i18n/language-context'
import { products, type Product } from '../../content/products'
import { ArrowUpRightIcon, NodeGlyph } from '../Brand'

type Visible = Product & { readonly status: 'live' | 'beta' }

function isVisible(product: Product): product is Visible {
  return product.status === 'live' || product.status === 'beta'
}

function StatusChip({
  status,
  label,
  onInk = false,
}: {
  status: 'live' | 'beta'
  label: string
  onInk?: boolean
}) {
  if (status === 'live') {
    return (
      <span className="label-mono inline-flex items-center rounded-full bg-lime px-2.5 py-1 text-ink">
        {label}
      </span>
    )
  }
  return (
    <span
      className={`label-mono inline-flex items-center rounded-full border px-2.5 py-1 ${
        onInk ? 'border-cream/25 text-cream/80' : 'border-ink/20 text-ink-700'
      }`}
    >
      {label}
    </span>
  )
}

/** Home products block: live products first as real surfaces, then the tools we run. */
export function Products() {
  const { t, lang } = useLanguage()
  const visible = products.filter(isVisible)
  const jobit = visible.find((product) => product.slug === 'jobit')
  const otherProducts = visible.filter(
    (product) => product.category === 'product' && product.slug !== 'jobit',
  )
  const tools = visible.filter((product) => product.category === 'tool')

  return (
    <section
      id="products"
      className="mx-auto max-w-[1240px] scroll-mt-24 px-5 pt-8 pb-4 sm:px-8 lg:pt-10 lg:pb-16"
    >
      <header className="max-w-[640px]">
        <h2 className="heading-l text-ink">{t.products.heading}</h2>
        <p className="mt-3 text-base leading-relaxed text-ink-700 lg:mt-4 lg:text-lg">
          {t.products.intro}
        </p>
      </header>

      {jobit && (
        <div className="mt-6 rounded-card bg-ink p-6 text-cream lg:mt-10 lg:grid lg:grid-cols-12 lg:gap-12 lg:rounded-panel lg:px-12 lg:py-12">
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center gap-3.5">
              <h3 className="text-title-xl leading-none font-extrabold tracking-[-0.035em] lg:text-display">
                {jobit.name}
              </h3>
              <StatusChip
                status={jobit.status}
                label={t.products.status[jobit.status]}
                onInk
              />
            </div>
            <p className="mt-3 text-base leading-relaxed text-cream/75 lg:mt-5 lg:max-w-[420px] lg:text-lead lg:leading-[1.6]">
              {jobit.summary[lang]}
            </p>
            <a
              href={jobit.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-lime px-5 text-sm font-semibold text-ink transition-colors duration-200 hover:bg-lime-600 lg:mt-9 lg:w-auto lg:px-6"
            >
              {t.products.open} {jobit.name}
              <span className="sr-only"> {t.products.newTab}</span>
              <ArrowUpRightIcon size={16} />
            </a>
          </div>

          <ul className="mt-6 border-t border-cream/12 lg:col-span-6 lg:mt-0 lg:flex lg:flex-col lg:justify-center">
            {t.products.jobit.facts.map((fact) => (
              <li
                key={fact}
                className="flex items-start gap-3 border-b border-cream/12 py-3.5 text-fine leading-snug text-cream last:border-b-0 lg:items-center lg:gap-3.5 lg:border-t lg:border-b-0 lg:py-4 lg:text-lead-sm lg:first:border-t-0"
              >
                <span className="mt-0.5 text-lime lg:mt-0">
                  <NodeGlyph size={16} />
                </span>
                {fact}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-3 flex flex-col gap-3 lg:mt-4 lg:grid lg:grid-cols-2 lg:gap-4">
        {otherProducts.map((product) => (
          <article
            key={product.slug}
            className="rounded-card-sm bg-cream-deep p-6 lg:flex lg:flex-col lg:rounded-card lg:p-8"
          >
            <div className="flex items-center gap-3">
              <h3 className="text-2xl leading-none font-bold tracking-[-0.03em] text-ink lg:text-title-lg">
                {product.name}
              </h3>
              <StatusChip
                status={product.status}
                label={t.products.status[product.status]}
              />
            </div>
            <p className="mt-3 text-copy-sm leading-relaxed text-ink-700 lg:mt-4 lg:max-w-[420px] lg:flex-1 lg:text-lead-sm">
              {product.summary[lang]}
            </p>
            <a
              href={product.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-4 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-ink decoration-ink/30 underline-offset-4 hover:underline lg:mt-7 lg:text-small"
            >
              {t.products.open} {product.name}
              <span className="sr-only"> {t.products.newTab}</span>
              <ArrowUpRightIcon size={15} />
            </a>
          </article>
        ))}
      </div>

      <div className="mt-9 lg:mt-12">
        <h3 className="text-lead font-bold tracking-[-0.02em] text-ink lg:text-title-sm">
          {t.products.toolsHeading}
        </h3>
        <ul className="mt-4 overflow-hidden rounded-card-sm border border-ink/10 bg-cream lg:mt-5 lg:rounded-card">
          {tools.map((tool, index) => (
            <li
              key={tool.slug}
              className={`px-5 py-4 transition-colors duration-200 hover:bg-ink/[0.035] lg:grid lg:grid-cols-[220px_1fr_auto] lg:items-center lg:gap-6 lg:px-8 lg:py-5 ${
                index === 0 ? '' : 'border-t border-ink/10'
              }`}
            >
              <div className="flex items-center justify-between gap-2 lg:justify-start lg:gap-3">
                <div className="flex items-center gap-2.5 lg:gap-3">
                  <span className="text-base font-semibold text-ink lg:text-lead-sm">
                    {tool.name}
                  </span>
                  <StatusChip
                    status={tool.status}
                    label={t.products.status[tool.status]}
                  />
                </div>
                <a
                  href={tool.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${t.products.open} ${tool.name}`}
                  className="group inline-flex size-10 items-center justify-center rounded-full border border-ink/12 text-ink lg:hidden"
                >
                  <ArrowUpRightIcon size={16} />
                </a>
              </div>
              <p className="mt-1.5 pr-8 text-sm leading-relaxed text-ink-700 lg:mt-0 lg:pr-0 lg:text-small">
                {tool.summary[lang]}
              </p>
              <a
                href={tool.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group hidden w-fit items-center gap-1.5 text-sm font-semibold text-ink lg:inline-flex"
              >
                {t.products.open} {tool.name}
                <span className="sr-only"> {t.products.newTab}</span>
                <ArrowUpRightIcon size={15} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
