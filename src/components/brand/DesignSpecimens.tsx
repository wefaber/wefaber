import tokens from 'virtual:tokens'
import { useLanguage } from '../../i18n/language-context'

const FONTS = [
  ['Special Gothic', 'var(--display)', 400],
  ['Plus Jakarta Sans', "'Plus Jakarta Sans', sans-serif", 400],
] as const

const named = (prefix: string) =>
  Object.entries(tokens.ui).filter(([name]) => name.startsWith(prefix))

export function TypeSpecimens() {
  return (
    <ul className="brand-rows">
      {FONTS.map(([name, fontFamily, fontWeight]) => (
        <li key={name}>
          <span className="mono">{name}</span>
          <p
            className="brand-specimen"
            style={{ fontFamily, fontWeight, fontStretch: '125%' }}
          >
            WeFaber 0123456789
          </p>
        </li>
      ))}
      {named('t-').map(([name, value]) => (
        <li key={name}>
          <span className="mono">
            --mh-{name}: {value}
          </span>
          <p className="brand-specimen" style={{ fontSize: value }}>
            WeFaber
          </p>
        </li>
      ))}
    </ul>
  )
}

export function Radii() {
  return (
    <ul className="brand-grid">
      {named('r-').map(([name, value]) => (
        <li className="brand-card" key={name}>
          <i className="brand-radius" style={{ borderRadius: value }} />
          <span className="mono">
            --mh-{name}: {value}
          </span>
        </li>
      ))}
    </ul>
  )
}

export function Buttons() {
  const { t } = useLanguage()
  const d = t.brand.design

  return (
    <ul className="brand-rows">
      {(
        [
          ['brand-btn', d.primary],
          ['brand-btn brand-btn--line', d.secondary],
          ['brand-btn brand-btn--round', d.round],
        ] as const
      ).map(([className, name]) => (
        <li key={className}>
          <span className="mono">{name}</span>
          <div>
            <button type="button" className={className} aria-label={name}>
              {className.endsWith('round') ? '◐' : name}
            </button>
          </div>
        </li>
      ))}
    </ul>
  )
}

export function Motion() {
  const { t } = useLanguage()
  const d = t.brand.design
  const rows = [
    ...named('m-').map(([name, value]) => [`--mh-${name}`, value]),
    ['--snap', tokens.ui.snap],
  ]

  return (
    <>
      <p>{d.motionIntro}</p>
      <div className="brand-table">
        <table>
          <thead>
            <tr>
              <th scope="col">Token</th>
              <th scope="col">{d.value}</th>
              <th scope="col">{d.use}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([name, value], i) => (
              <tr key={name}>
                <th scope="row" className="mono">
                  {name}
                </th>
                <td className="mono">{value}</td>
                <td>{d.motionUses[i]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}
