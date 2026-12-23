import { useLanguage } from '../../i18n/language-context'
import { Link } from '../../router/Link'
import { BRAND_ROUTES, type BrandRoute } from '../../router/routes'
import { PageHero } from '../PageHero'

/** Header band of the four brand pages, followed by the links between them. */
export function BrandHero({ route }: { route: BrandRoute }) {
  const { t } = useLanguage()
  const page = t.pages[route]

  return (
    <>
      <PageHero
        eyebrow={page.eyebrow}
        heading={page.heading}
        lede={page.lede}
      />
      <nav className="wrap brand-subnav" aria-label={t.brand.subnavLabel}>
        {BRAND_ROUTES.map((to) => (
          <Link
            key={to}
            to={to}
            aria-current={to === route ? 'page' : undefined}
          >
            {t.pages[to].eyebrow}
          </Link>
        ))}
      </nav>
    </>
  )
}
