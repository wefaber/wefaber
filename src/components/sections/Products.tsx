import { useLanguage } from '../../i18n/language-context'
import { products, type Product } from '../../content/products'
import { PrimaryArrow } from './Hero'

type Visible = Product & { readonly status: 'live' | 'beta' }

/** Only public states render. 'poc' and 'internal' never reach the page. */
function isVisible(product: Product): product is Visible {
  return product.status === 'live' || product.status === 'beta'
}

/** Status chip: a label, never a control. */
export function StatusChip({ status }: { status: 'live' | 'beta' }) {
  const { t } = useLanguage()
  return (
    <span className="pill status-pill">
      <i aria-hidden="true" />
      {t.products.status[status]}
    </span>
  )
}

/**
 * The JobIt search screen: a live HTML mock of what JobIt works on (search without an account,
 * the four filters, the listings, saved and discarded offers kept in the browser). It is drawn
 * as one picture for assistive tech (role="img"): the words beside it carry the same facts.
 */
function JobItFrame({ label }: { label: string }) {
  const { t } = useLanguage()
  const f = t.products.jobit.frame
  return (
    <div className="jobit-frame" role="img" aria-label={label}>
      <div className="jobit-frame__inner">
        <div className="jobit-frame__bar">
          <span className="jobit-frame__dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="jobit-frame__url">{f.url}</span>
        </div>
        <div className="jobit-frame__body">
          <div className="jobit-frame__head">
            <span className="jobit-frame__name">JobIt</span>
            <span className="jobit-frame__search">
              <span>{f.searchPlaceholder}</span>
              <span className="jobit-frame__go">{f.search}</span>
            </span>
          </div>
          <div className="jobit-frame__filters">
            {f.filters.map((filter, i) => (
              <span
                key={filter}
                className={`jobit-frame__chip${i === 0 ? ' is-active' : ''}`}
              >
                {filter}
              </span>
            ))}
          </div>
          <ul className="jobit-frame__list">
            {f.jobs.map((job, i) => (
              <li
                key={job.role}
                className={`jobit-frame__job${i === f.jobs.length - 1 ? ' jobit-frame__job--saved' : ''}`}
              >
                <span className="jobit-frame__jobmain">
                  <span className="jobit-frame__role">{job.role}</span>
                  <span className="jobit-frame__meta">{job.place}</span>
                </span>
                <span className="jobit-frame__tag">{job.tag}</span>
                <span className="jobit-frame__act">{f.discard}</span>
                <span className="jobit-frame__act jobit-frame__act--save">
                  {i === f.jobs.length - 1 ? f.saved.split(' ')[0] : f.save}
                </span>
              </li>
            ))}
          </ul>
          <p className="jobit-frame__note">
            <i aria-hidden="true" />
            {f.saved}
          </p>
        </div>
      </div>
    </div>
  )
}

/**
 * Products: the heading and the featured product, JobIt, in two columns: the facts and the one
 * action on the left, the search screen on the right.
 */
export function Products() {
  const { t, lang } = useLanguage()
  const jobit = products.filter(isVisible).find((p) => p.slug === 'jobit')

  return (
    <section className="section" id="products" aria-labelledby="products-h">
      <div className="wrap">
        <div className="section-head">
          <h2 id="products-h">{t.products.heading}</h2>
          <p>{t.products.intro}</p>
        </div>

        {jobit && (
          <div className="grid prod-grid">
            <div className="span-5">
              <div className="prod-title">
                <h3>{jobit.name}</h3>
                <StatusChip status={jobit.status} />
              </div>
              <p className="t-body item-body">{jobit.summary[lang]}</p>
              <ul className="prod-facts">
                {t.products.jobit.facts.map((fact) => (
                  <li key={fact}>{fact}</li>
                ))}
              </ul>
              <div className="btn-row">
                <a
                  className="btn btn--primary"
                  href={jobit.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t.products.open} {jobit.name}
                  <PrimaryArrow />
                </a>
              </div>
            </div>
            <div className="span-7">
              <JobItFrame label={`${t.products.jobit.frame.title}`} />
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
