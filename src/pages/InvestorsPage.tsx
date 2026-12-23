import { BrandHero } from '../components/brand/BrandHero'
import { ProductList } from '../components/brand/ProductList'
import { Sections } from '../components/brand/Sections'
import { mailto } from '../content/mailto'
import { useLanguage } from '../i18n/language-context'

export function InvestorsPage() {
  const { t } = useLanguage()
  const v = t.brand.investors

  return (
    <>
      <BrandHero route="/investors" />
      <Sections
        label={t.pages['/investors'].eyebrow}
        items={[
          {
            id: 'studio',
            title: t.home.investorsHeading,
            body: (
              <>
                <p className="t-lead">{t.home.investorsStudio}</p>
                <p>{t.mission.body}</p>
              </>
            ),
          },
          {
            id: 'products',
            title: t.home.footerGroups[0],
            body: <ProductList category="product" />,
          },
          {
            id: 'tools',
            title: t.home.toolsHeading,
            body: <ProductList category="tool" />,
          },
          {
            id: 'contact',
            title: t.pages['/contacto'].eyebrow,
            body: (
              <>
                <p>{t.home.investorsLead}</p>
                <p>
                  <a className="btn btn--primary" href={mailto(v.subject)}>
                    {v.write}
                  </a>
                </p>
              </>
            ),
          },
        ]}
      />
    </>
  )
}
