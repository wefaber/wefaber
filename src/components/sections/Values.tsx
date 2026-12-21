import { useLanguage } from '../../i18n/language-context'
import { Link } from '../../router/Link'
import { HiveStrip } from '../hive/HiveStrip'
import { BAND_VALUES, BAND_VALUES_PHONE } from '../hive/lattices'

/** The two principles, shown on the home page (with band and link) and on /values. */
export function Values({
  withBand = false,
  showLink = false,
  auto = false,
}: {
  withBand?: boolean
  showLink?: boolean
  auto?: boolean
}) {
  const { t } = useLanguage()

  return (
    <section
      className={`section${auto ? ' page-auto' : ''}`}
      id="values"
      aria-labelledby="values-h"
    >
      <div className="wrap">
        <div className="section-head">
          <h2 id="values-h">{t.values.heading}</h2>
        </div>

        <div className="duo">
          {t.values.items.map((item) => (
            <div key={item.title}>
              <h3>{item.title}</h3>
              <p className="t-body item-body">{item.body}</p>
            </div>
          ))}
        </div>

        {showLink && (
          <p className="section-foot">
            <Link className="link" to="/values">
              {t.teaser.values.cta}
            </Link>
          </p>
        )}

        {withBand && (
          <div className="band">
            <HiveStrip
              lattice={BAND_VALUES}
              phoneLattice={BAND_VALUES_PHONE}
              anim="row"
              seed={14}
              pauseLabel={t.hive.pause}
              playLabel={t.hive.play}
            />
          </div>
        )}
      </div>
    </section>
  )
}
