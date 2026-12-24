import type { CSSProperties } from 'react'
import { useLanguage } from '../i18n/language-context'
import './backers.css'

/**
 * The startup programs that back the studio. The marks are masks, so each takes the footer's ink.
 * `ratio` is the file's width over its height; `height` evens out their optical size.
 */
const BACKERS = [
  {
    name: 'Cartesia',
    href: 'https://cartesia.ai',
    file: 'cartesia',
    ratio: 1102 / 156,
    height: 22,
  },
  {
    name: 'Fish Audio',
    href: 'https://fish.audio',
    file: 'fish-audio',
    ratio: 435 / 161,
    height: 32,
    suffix: 'Fish Audio',
  },
  {
    name: 'Microsoft for Startups',
    href: 'https://www.microsoft.com/startups',
    file: 'microsoft',
    ratio: 604 / 129,
    height: 28,
    suffix: 'for Startups',
  },
  {
    name: 'AMD AI',
    href: 'https://www.amd.com/en/developer.html',
    file: 'amd',
    ratio: 277 / 66,
    height: 22,
    suffix: 'AI',
  },
] as const

export function Backers() {
  const { t } = useLanguage()
  return (
    <div className="backers">
      <p>{t.home.backers}</p>
      <ul>
        {BACKERS.map((b) => (
          <li key={b.file}>
            <a
              href={b.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={b.name}
            >
              <i
                aria-hidden="true"
                style={
                  {
                    '--mark': `url(/backers/${b.file}.svg)`,
                    height: b.height,
                    width: Math.round(b.height * b.ratio),
                  } as CSSProperties
                }
              />
              {'suffix' in b && <span aria-hidden="true">{b.suffix}</span>}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
