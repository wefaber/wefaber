import { useLanguage } from '../../i18n/language-context'
import { products, type Product } from '../../content/products'
import { HiveStrip } from '../hive/HiveStrip'
import { BAND_TOOLS, BAND_TOOLS_PHONE } from '../hive/lattices'

type Visible = Product & { readonly status: 'live' | 'beta' }
const isVisible = (p: Product): p is Visible =>
  p.status === 'live' || p.status === 'beta'

/** The five tools the studio builds and runs for its products, each at its own address. */
export function Tools() {
  const { t, lang } = useLanguage()
  const tools = products.filter(isVisible).filter((p) => p.category === 'tool')

  return (
    <section className="section" id="tools" aria-labelledby="tools-h">
      <div className="wrap">
        <div className="section-head">
          <h2 id="tools-h">{t.tools.heading}</h2>
          <p>{t.tools.intro}</p>
        </div>

        <ul className="tool-list">
          {tools.map((tool) => (
            <li className="tool-row" key={tool.slug}>
              <span className="tool-row__name">{tool.name}</span>
              <span className="tool-row__what">{tool.summary[lang]}</span>
              <a
                className="link tool-row__link"
                href={tool.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t.products.open} {tool.name}
              </a>
            </li>
          ))}
        </ul>

        <div className="band">
          <HiveStrip
            lattice={BAND_TOOLS}
            phoneLattice={BAND_TOOLS_PHONE}
            anim="row"
            seed={19}
            pauseLabel={t.hive.pause}
            playLabel={t.hive.play}
          />
        </div>
      </div>
    </section>
  )
}
