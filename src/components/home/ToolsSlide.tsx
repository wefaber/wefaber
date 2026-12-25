/** Section 5: the tools as one network. The scroll position walks through them. */
import type { CSSProperties } from 'react'
import { products } from '../../content/products'
import { useLanguage } from '../../i18n/language-context'

const TOOLS = [
  ['wegraph', 'WeGraph'],
  ['kit', 'Kit'],
  ['cdn', 'CDN'],
  ['status', 'Status'],
] as const

const bySlug = (slug: string) => products.find((p) => p.slug === slug)!

/** The concave fillet where the bar meets the top right of a node; mirrored for the other sides. */
const FILLET = 'M36.41 -16.55A18 18 0 0 0 52.8 -6L52.8 0L30 0Z'

/** A circle that flows into the bar on the sides where the bar leaves it. */
function Node({ left, right }: { left: boolean; right: boolean }) {
  const sides = [...(left ? [-1] : []), ...(right ? [1] : [])]
  return (
    <svg viewBox="-56 -40 112 80" aria-hidden="true">
      <circle r="40" />
      {sides.map((x) =>
        [1, -1].map((y) => (
          <path key={`${x}${y}`} d={FILLET} transform={`scale(${x} ${y})`} />
        )),
      )}
    </svg>
  )
}

export function ToolsSlide({
  tool,
  onSelect,
}: {
  tool: number
  onSelect: (index: number) => void
}) {
  const { t, lang } = useLanguage()

  return (
    <section className="mh-slide mh-slide--tools" data-slide>
      <div className="mh-slide__body">
        <h3>{t.home.toolsHeading}</h3>
        <p>{t.home.toolsIntro}</p>
        <div
          className="mh-net"
          role="tablist"
          aria-label={t.home.toolsHeading}
          style={{ '--i': tool } as CSSProperties}
        >
          {TOOLS.map(([slug, name], i) => (
            <button
              key={slug}
              type="button"
              role="tab"
              id={`mh-tool-${slug}`}
              aria-controls={`mh-about-${slug}`}
              aria-selected={tool === i}
              onClick={() => onSelect(i)}
            >
              <Node left={i > 0} right={i < TOOLS.length - 1} />
              <span>{name}</span>
            </button>
          ))}
          {/* Keyed so the shrink and grow replay on every move. */}
          <i className="mh-net__marker" aria-hidden="true">
            <Node key={`swell-${tool}`} left right />
            <b key={`ring-${tool}`} />
          </i>
        </div>
        <div className="mh-tool">
          {TOOLS.map(([slug, name], i) => (
            <div
              key={slug}
              role="tabpanel"
              id={`mh-about-${slug}`}
              aria-labelledby={`mh-tool-${slug}`}
              hidden={tool !== i}
            >
              <h4>{name}</h4>
              <p>{bySlug(slug).summary[lang]}</p>
              <a
                href={bySlug(slug).url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t.products.open} {name}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
