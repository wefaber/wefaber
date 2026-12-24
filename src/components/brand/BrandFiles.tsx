import tokens from 'virtual:tokens'
import { useLanguage } from '../../i18n/language-context'

const { light, dark } = tokens.home

/** The brand's four colours, in the order of `brand.palette`. */
const PALETTE = [light.bg!, light.text!, light.node!, dark.node!]
const [cream, ink, forest] = PALETTE

/**
 * Every file here is written by `bun run assets`. Each row: what is previewed, the ground it is
 * shown on, and the formats to download.
 */
const FILES = [
  ['wefaber-wordmark-ink', cream, ['svg', 'png']],
  ['wefaber-wordmark-cream', forest, ['svg', 'png']],
  ['wefaber-wordmark-lime', ink, ['svg', 'png']],
  ['wefaber-mark', cream, ['svg']],
] as const

const ICONS = [
  ['favicon.png', 512, 512],
  ['icon-192.png', 192, 192],
  ['apple-touch-icon.png', 180, 180],
  ['og-image.png', 1200, 630],
] as const

function Download({ href }: { href: string }) {
  const { t } = useLanguage()
  const file = href.slice(href.lastIndexOf('/') + 1)

  return (
    <a className="brand-btn brand-btn--line" href={href} download>
      {t.brand.download} {file.slice(file.lastIndexOf('.') + 1).toUpperCase()}
      <span className="brand-sr"> {file}</span>
    </a>
  )
}

/** The logo: its files, the room it needs and what not to do with it. */
export function BrandFiles() {
  const { t } = useLanguage()
  const logo = t.brand.logo

  return (
    <>
      <p>{t.brand.nameRule}</p>
      <ul className="brand-grid brand-files">
        {FILES.map(([name, ground, formats]) => (
          <li className="brand-card" key={name}>
            <span className="brand-stage" style={{ background: ground }}>
              <img src={`/brand/${name}.svg`} alt="" loading="lazy" />
            </span>
            <span className="mono">{name}</span>
            {formats.map((format) => (
              <Download key={format} href={`/brand/${name}.${format}`} />
            ))}
          </li>
        ))}
        {ICONS.map(([file, width, height]) => (
          <li className="brand-card" key={file}>
            <img
              src={`/${file}`}
              alt=""
              width={width}
              height={height}
              loading="lazy"
            />
            <span className="mono">
              {file} · {width}×{height}
            </span>
            <Download href={`/${file}`} />
          </li>
        ))}
      </ul>
      <h3>{logo.clearTitle}</h3>
      <img
        className="brand-figure"
        src="/brand/wefaber-clear-space.svg"
        alt={logo.clearAlt}
        loading="lazy"
      />
      <p>{logo.clearRule}</p>
      <h3>{logo.sizeTitle}</h3>
      <p>{logo.sizeRule}</p>
      <h3>{logo.avoidTitle}</h3>
      <ul className="brand-list">
        {logo.avoid.map((rule) => (
          <li key={rule}>{rule}</li>
        ))}
      </ul>
    </>
  )
}

export function BrandColours() {
  const { t } = useLanguage()

  return (
    <ul className="brand-grid">
      {t.brand.palette.map(([name, use], i) => (
        <li className="brand-card" key={name}>
          <i className="brand-chip" style={{ background: PALETTE[i] }} />
          <h3>{name}</h3>
          <span className="mono">{PALETTE[i]}</span>
          <span>{use}</span>
        </li>
      ))}
    </ul>
  )
}

const FONTS = [
  ['Special Gothic', 'var(--display)', 'Special+Gothic'],
  ['Plus Jakarta Sans', "'Plus Jakarta Sans', sans-serif", 'Plus+Jakarta+Sans'],
  ['JetBrains Mono', "'JetBrains Mono', monospace", 'JetBrains+Mono'],
] as const

export function BrandType() {
  const { t } = useLanguage()

  return (
    <ul className="brand-rows">
      {FONTS.map(([name, fontFamily, specimen], i) => (
        <li key={name}>
          <h3>{name}</h3>
          <div>
            <p
              className="brand-specimen"
              style={{ fontFamily, fontStretch: '125%' }}
            >
              WeFaber 0123456789
            </p>
            <p>{t.brand.fontUses[i]}</p>
            <p>
              <a
                href={`https://fonts.google.com/specimen/${specimen}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Google Fonts (OFL)
                <span className="brand-sr"> {name}</span>
              </a>
            </p>
          </div>
        </li>
      ))}
    </ul>
  )
}
