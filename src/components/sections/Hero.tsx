import { useLanguage } from '../../i18n/language-context'
import { products } from '../../content/products'
import { Link } from '../../router/Link'
import { LAB } from '../../hive'
import { HiveStrip } from '../hive/HiveStrip'
import { LAB_PHONE } from '../hive/lattices'

/** "Open JobIt": the page's main action, drawn as the primary button with the kit's arrow. */
export function PrimaryArrow() {
  return (
    <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
      <path className="m-arrow__stem" d="M1 6h8" />
      <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
    </svg>
  )
}

/**
 * The first screen alone: the statement hero. The h1 says what the studio is and where; the
 * lead carries the products and one hard fact; the live Hive band sits at the foot under the
 * words, with the studio facts under it.
 */
export function Hero() {
  const { t } = useLanguage()
  const jobit = products.find((p) => p.slug === 'jobit')

  return (
    <section
      className="hero hero--statement"
      id="top"
      data-enter
      aria-labelledby="hero-h"
    >
      <div className="wrap">
        <div className="hero-text hero__in">
          <h1 id="hero-h">{t.hero.headline}</h1>
          <p className="hero__lead">{t.hero.lede}</p>
          <div className="btn-row">
            {jobit && (
              <a
                className="btn btn--primary"
                href={jobit.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t.hero.ctaPrimary}
                <PrimaryArrow />
              </a>
            )}
            <Link className="btn btn--secondary" to="/tech">
              {t.hero.ctaSecondary}
            </Link>
          </div>

          <dl className="hero-facts">
            {t.hero.facts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>

          <div className="hero-art">
            <HiveStrip
              lattice={LAB}
              phoneLattice={LAB_PHONE}
              anim="pulse"
              seed={1}
              pauseLabel={t.hive.pause}
              playLabel={t.hive.play}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
