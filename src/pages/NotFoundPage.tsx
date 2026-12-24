import { useLanguage } from '../i18n/language-context'
import { Link } from '../router/Link'

export function NotFoundPage() {
  const { t } = useLanguage()

  return (
    <section className="pg-hero" aria-labelledby="nf-h">
      <p className="pg-eyebrow">404</p>
      <h1 id="nf-h">{t.notFound.heading}</h1>
      <p>{t.notFound.body}</p>
      <Link className="pg-button" to="/">
        {t.notFound.cta}
      </Link>
    </section>
  )
}
