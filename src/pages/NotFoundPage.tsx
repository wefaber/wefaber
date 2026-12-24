import { useLanguage } from '../i18n/language-context'
import { Link } from '../router/Link'

export function NotFoundPage() {
  const { t } = useLanguage()

  return (
    <p className="brand-center">
      <Link className="brand-btn" to="/">
        {t.notFound.cta}
      </Link>
    </p>
  )
}
