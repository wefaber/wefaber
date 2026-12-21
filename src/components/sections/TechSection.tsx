import { useLanguage } from '../../i18n/language-context'
import { Link } from '../../router/Link'
import { HiveStrip } from '../hive/HiveStrip'
import { BAND_TECH, BAND_TECH_PHONE } from '../hive/lattices'

/** The technology teaser on the home page: six groups of the stack and a link to the full page. */
export function TechSection() {
  const { t } = useLanguage()

  return (
    <section className="section" id="tech" aria-labelledby="tech-h">
      <div className="wrap">
        <div className="section-head">
          <h2 id="tech-h">{t.techHome.heading}</h2>
          <p>{t.techHome.summary}</p>
        </div>

        <ul className="chips" aria-label={t.techHome.heading}>
          {t.techHome.groups.map((group) => (
            <li key={group}>{group}</li>
          ))}
        </ul>

        <div className="section-foot btn-row">
          <Link className="btn btn--secondary" to="/tech">
            {t.teaser.tech.cta}
          </Link>
        </div>

        <div className="band">
          <HiveStrip
            lattice={BAND_TECH}
            phoneLattice={BAND_TECH_PHONE}
            anim="row"
            seed={15}
            pauseLabel={t.hive.pause}
            playLabel={t.hive.play}
          />
        </div>
      </div>
    </section>
  )
}
