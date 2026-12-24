import { contrastRatio } from '../../config/contrast'
import type { Themes, Tokens } from '../../config/token-types'
import { products } from '../../content/products'
import { useLanguage } from '../../i18n/language-context'

export type Pair = readonly [text: string, background: string]

function Swatches({ theme, name }: { theme: Themes['light']; name: string }) {
  return (
    <div>
      <h3>{name}</h3>
      <ul className="brand-swatches">
        {Object.entries(theme).map(([token, value]) => (
          <li key={token}>
            <i style={{ background: value }} />
            <span className="mono">
              {token}
              <br />
              {value}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

/** The ratio of two colours and whether normal text passes AA. */
function Ratio({ text, background }: { text: string; background: string }) {
  const { t, lang } = useLanguage()
  const ratio = contrastRatio(text, background)
  const shown = ratio.toFixed(2)

  return (
    <>
      <span className="brand-sample" style={{ background, color: text }}>
        Aa
      </span>{' '}
      {lang === 'es' ? shown.replace('.', ',') : shown}:1{' '}
      {ratio >= 4.5 ? t.brand.design.pass : t.brand.design.fail}
    </>
  )
}

/** Swatches of both themes, then the contrast of each text pair. */
export function Colours({
  themes,
  pairs,
}: {
  themes: Themes
  pairs: readonly Pair[]
}) {
  const { t } = useLanguage()
  const d = t.brand.design
  const columns = [
    [d.light, themes.light],
    [d.dark, themes.dark],
  ] as const

  return (
    <>
      <div className="brand-themes">
        {columns.map(([name, theme]) => (
          <Swatches key={name} theme={theme} name={name} />
        ))}
      </div>
      <div className="brand-table">
        <table>
          <caption>{d.caption}</caption>
          <thead>
            <tr>
              <th scope="col">{d.pair}</th>
              {columns.map(([name]) => (
                <th key={name} scope="col">
                  {name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {pairs.map((pair) => (
              <tr key={pair.join()}>
                <th scope="row" className="mono">
                  {pair.join(' / ')}
                </th>
                {columns.map(([name, theme]) => (
                  <td key={name} data-theme-name={name}>
                    <Ratio
                      text={theme[pair[0]]!}
                      background={theme[pair[1]]!}
                    />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}

/** The colours each product's section has on the home. */
export function PanelColours({ panels }: { panels: Tokens['panels'] }) {
  return (
    <ul className="brand-grid">
      {Object.entries(panels).map(([slug, { base, fg }]) => (
        <li className="brand-card" key={slug}>
          <strong>{products.find((p) => p.slug === slug)!.name}</strong>
          <span className="mono">
            {base} / {fg}
          </span>
          <span>
            <Ratio text={fg!} background={base!} />
          </span>
        </li>
      ))}
    </ul>
  )
}
