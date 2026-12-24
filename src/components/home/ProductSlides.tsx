/** Sections 1..4: the three products and Ether. */
import { lazy, Suspense } from 'react'
import { products } from '../../content/products'
import { useLanguage } from '../../i18n/language-context'

const EtherFigure = lazy(() => import('./EtherFigure'))

const SHOTS = ['jobit', 'learnit', 'mychecklist'] as const

const bySlug = (slug: string) => products.find((p) => p.slug === slug)!

function ProductHead({ slug }: { slug: string }) {
  const { t, lang } = useLanguage()
  const product = bySlug(slug)
  return (
    <>
      <h3>{product.name}</h3>
      <p>{product.summary[lang]}</p>
      <div className="mh-meta">
        <span className="mh-chip">
          {t.products.status[product.status as 'live' | 'beta']}
        </span>
        <a href={product.url} target="_blank" rel="noopener noreferrer">
          {t.products.open} {product.name}
        </a>
      </div>
    </>
  )
}

function ShotSlide({ slug }: { slug: (typeof SHOTS)[number] }) {
  const { t } = useLanguage()
  return (
    <section className={`mh-slide mh-slide--${slug}`} data-slide>
      <div className="mh-slide__body">
        <ProductHead slug={slug} />
        <picture className="mh-shot">
          <source
            media="(max-width: 700px)"
            srcSet={`/home/${slug}-m.webp`}
            width={750}
            height={1624}
          />
          <img
            src={`/home/${slug}.webp`}
            alt={t.home.shots[slug]}
            width={1440}
            height={900}
            loading="lazy"
            decoding="async"
          />
        </picture>
      </div>
    </section>
  )
}

export function ProductSlides({ etherSize }: { etherSize: number }) {
  const { t } = useLanguage()
  return (
    <>
      {SHOTS.map((slug) => (
        <ShotSlide key={slug} slug={slug} />
      ))}
      <section className="mh-slide mh-slide--ether" data-slide>
        <div className="mh-slide__body">
          <ProductHead slug="ether" />
          <div className="mh-ether">
            {etherSize > 0 && (
              <Suspense fallback={null}>
                <EtherFigure size={etherSize} label={t.home.etherHint} />
              </Suspense>
            )}
          </div>
          <span className="mh-hint">{t.home.etherHint}</span>
        </div>
      </section>
    </>
  )
}
