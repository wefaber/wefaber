import { useLanguage } from '../../i18n/language-context'

/** Every file here is written by `bun run assets` from /brand. */
const FILES = [
  ['/favicon.png', 512, 512],
  ['/icon-192.png', 192, 192],
  ['/apple-touch-icon.png', 180, 180],
  ['/logo-mark.png', 128, 128],
  ['/og-image.png', 1200, 630],
] as const

export function BrandFiles() {
  const { t } = useLanguage()

  return (
    <>
      <p>{t.brand.nameRule}</p>
      <ul className="brand-grid brand-files">
        {FILES.map(([file, width, height]) => (
          <li className="brand-card" key={file}>
            <img
              src={file}
              alt=""
              width={width}
              height={height}
              loading="lazy"
            />
            <span className="mono">
              {file.slice(1)} · {width}×{height}
            </span>
            <a className="brand-btn brand-btn--line" href={file} download>
              {t.brand.download}
              <span className="brand-sr"> {file.slice(1)}</span>
            </a>
          </li>
        ))}
      </ul>
    </>
  )
}
