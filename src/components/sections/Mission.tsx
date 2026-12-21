import { useLanguage } from '../../i18n/language-context'

/** What the studio does, in one block, on /values. */
export function Mission() {
  const { t } = useLanguage()

  return (
    <section className="section page-auto" aria-labelledby="mission-h">
      <div className="wrap">
        <div className="section-head">
          <h2 id="mission-h">{t.mission.heading}</h2>
          <p>{t.mission.body}</p>
        </div>
      </div>
    </section>
  )
}
