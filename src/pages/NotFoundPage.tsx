import { useLanguage } from '../i18n/language-context'
import { Link } from '../router/Link'

export function NotFoundPage() {
  const { t } = useLanguage()

  return (
    <section className="section page-auto page-hero" aria-labelledby="nf-h">
      <div className="wrap">
        <div className="section-head">
          <p className="t-label">404</p>
          <h1 id="nf-h">{t.notFound.heading}</h1>
          <p>{t.notFound.body}</p>
          <div className="btn-row">
            <Link className="btn btn--primary" to="/">
              {t.notFound.cta}
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
