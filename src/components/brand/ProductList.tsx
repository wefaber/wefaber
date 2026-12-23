import { products, type ProductCategory } from '../../content/products'
import { useLanguage } from '../../i18n/language-context'

/** The live and beta products or tools, with their status. */
export function ProductList({ category }: { category: ProductCategory }) {
  const { t, lang } = useLanguage()

  return (
    <ul className="brand-rows">
      {products.map((p) =>
        p.category === category &&
        (p.status === 'live' || p.status === 'beta') ? (
          <li key={p.slug}>
            <a className="mono" href={p.url}>
              {p.name}
            </a>
            <p>
              {p.summary[lang]} ({t.products.status[p.status]})
            </p>
          </li>
        ) : null,
      )}
    </ul>
  )
}
