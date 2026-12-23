import { contrastRatio } from '../../config/contrast'
import type { Themes } from '../../config/token-types'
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

/** One theme pair: a sample, its ratio and whether normal text passes AA. */
function Cell({ theme, pair }: { theme: Themes['light']; pair: Pair }) {
  const { t, lang } = useLanguage()
  const [text, background] = pair.map((name) => theme[name]!)
  const ratio = contrastRatio(text!, background!)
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
  caption,
}: {
  themes: Themes
  pairs: readonly Pair[]
  caption: string
}) {
  const { t } = useLanguage()
  const d = t.brand.design

  return (
    <>
      <div className="brand-themes">
        <Swatches theme={themes.light} name={d.light} />
        <Swatches theme={themes.dark} name={d.dark} />
      </div>
      <div className="brand-table">
        <table>
          <caption>{caption}</caption>
          <thead>
            <tr>
              <th scope="col">{d.pair}</th>
              <th scope="col">{d.light}</th>
              <th scope="col">{d.dark}</th>
            </tr>
          </thead>
          <tbody>
            {pairs.map((pair) => (
              <tr key={pair.join()}>
                <th scope="row" className="mono">
                  {pair.join(' / ')}
                </th>
                <td data-theme-name={d.light}>
                  <Cell theme={themes.light} pair={pair} />
                </td>
                <td data-theme-name={d.dark}>
                  <Cell theme={themes.dark} pair={pair} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}
