import { BrandFiles } from '../components/brand/BrandFiles'
import { BrandHero } from '../components/brand/BrandHero'
import { Sections } from '../components/brand/Sections'
import { products } from '../content/products'
import { site } from '../config/site'
import { useLanguage } from '../i18n/language-context'
import { mailto } from '../content/mailto'

export function PressPage() {
  const { t } = useLanguage()
  const b = t.brand
  const p = b.press
  const named = (category: 'product' | 'tool') =>
    products
      .filter(
        (x) =>
          x.category === category &&
          (x.status === 'live' || x.status === 'beta'),
      )
      .map((x) => x.name)
      .join(', ')

  const facts = [
    [p.facts.what, p.what],
    [p.facts.where, p.where],
    [p.facts.founder, 'Facundo Presa'],
    [p.facts.products, named('product')],
    [p.facts.tools, named('tool')],
    [p.facts.email, site.email],
    [p.facts.web, site.url],
  ]

  return (
    <>
      <BrandHero route="/press" />
      <Sections
        label={t.pages['/press'].eyebrow}
        items={[
          {
            id: 'about',
            title: p.about,
            body: (
              <>
                <p className="t-lead">{p.oneLine}</p>
                <p>{p.paragraph}</p>
              </>
            ),
          },
          {
            id: 'facts',
            title: p.factsTitle,
            body: (
              <dl className="brand-facts">
                {facts.map(([name, value]) => (
                  <div key={name}>
                    <dt>{name}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            ),
          },
          { id: 'brand', title: b.files, body: <BrandFiles /> },
          {
            id: 'contact',
            title: t.pages['/contacto'].eyebrow,
            body: (
              <p>
                <a className="btn btn--primary" href={mailto(p.subject)}>
                  {p.write}
                </a>
              </p>
            ),
          },
        ]}
      />
    </>
  )
}
