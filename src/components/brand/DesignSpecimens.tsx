import tokens from 'virtual:tokens'
import { useLanguage } from '../../i18n/language-context'

const FONTS = [
  ['Druk Text Wide 900', 'var(--font-display)', 900],
  ['Plus Jakarta Sans', 'var(--font-text)', 400],
  ['JetBrains Mono', 'var(--font-mono)', 500],
  ['Special Gothic', "'Special Gothic Variable', sans-serif", 700],
] as const

const TYPE = ['t-h1', 't-h2', 't-h3', 't-lead', 't-body', 't-small', 't-label']
const RADII = ['r-sm', 'r-md', 'r-lg', 'r-btn']
/** Same order as brand.design.motionUses; the easing closes the list. */
const MOTION = [
  'm-press',
  'm-out',
  'm-in',
  'm-panel',
  'm-slide',
  'm-image',
] as const

export function TypeSpecimens() {
  return (
    <ul className="brand-rows">
      {FONTS.map(([name, fontFamily, fontWeight]) => (
        <li key={name}>
          <span className="mono">{name}</span>
          <p className="brand-specimen" style={{ fontFamily, fontWeight }}>
            WeFaber 0123456789
          </p>
        </li>
      ))}
      {TYPE.map((name) => (
        <li key={name}>
          <span className="mono">
            --{name}: {tokens.kit[name]}
          </span>
          <p className="brand-specimen" style={{ fontSize: `var(--${name})` }}>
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
      {RADII.map((name) => (
        <li key={name}>
          <i
            className="brand-radius"
            style={{ borderRadius: `var(--${name})` }}
          />
          <span className="mono">
            --{name}: {tokens.kit[name]}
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
          ['btn btn--primary', d.primary],
          ['btn btn--secondary', d.secondary],
          ['btn btn--primary btn--sm', d.small],
        ] as const
      ).map(([className, name]) => (
        <li key={className}>
          <span className="mono">.{className.replaceAll(' ', '.')}</span>
          <div>
            <button type="button" className={className}>
              {name}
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
    ...MOTION.map((name) => [name, tokens.motion[name]]),
    ['ease', tokens.kit.ease],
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
                  --{name}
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
