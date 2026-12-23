import { useLanguage } from '../../i18n/language-context'

/** The two principles, on /values. */
export function Values() {
  const { t } = useLanguage()

  return (
    <section
      className="section page-auto"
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
      </div>
    </section>
  )
}
