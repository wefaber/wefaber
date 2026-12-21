import { useLanguage } from '../../i18n/language-context'
import { products, type Product } from '../../content/products'
import { HiveStrip } from '../hive/HiveStrip'
import { BAND_MORE, BAND_MORE_PHONE } from '../hive/lattices'
import { StatusChip } from './Products'

type Visible = Product & { readonly status: 'live' | 'beta' }
const isVisible = (p: Product): p is Visible =>
  p.status === 'live' || p.status === 'beta'

/** The two other products in the open (LearnIt in beta, MyChecklist live). */
export function MoreProducts() {
  const { t, lang } = useLanguage()
  const others = products
    .filter(isVisible)
    .filter((p) => p.category === 'product' && p.slug !== 'jobit')

  return (
    <section className="section" id="more-products" aria-labelledby="more-h">
      <div className="wrap">
        <div className="section-head">
          <h2 id="more-h">{t.more.heading}</h2>
          <p>{t.more.intro}</p>
        </div>

        <div className="duo">
          {others.map((product) => (
            <div key={product.slug}>
              <div className="item-title">
                <h3>{product.name}</h3>
                <StatusChip status={product.status} />
              </div>
              <p className="t-body item-body">{product.summary[lang]}</p>
              <p className="item-link">
                <a
                  className="link"
                  href={product.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t.products.open} {product.name}
                </a>
              </p>
            </div>
          ))}
        </div>

        <div className="band">
          <HiveStrip
            lattice={BAND_MORE}
            phoneLattice={BAND_MORE_PHONE}
            anim="row"
            seed={12}
            pauseLabel={t.hive.pause}
            playLabel={t.hive.play}
          />
        </div>
      </div>
    </section>
  )
}
