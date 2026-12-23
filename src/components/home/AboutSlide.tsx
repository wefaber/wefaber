/** Section 6: the studio, one tab at a time. The scroll position walks through the tabs. */
import { useLayoutEffect, useRef, type ReactNode } from 'react'
import { site } from '../../config/site'
import { products } from '../../content/products'
import { useLanguage } from '../../i18n/language-context'

const KEYS = ['mission', 'values', 'name', 'investors', 'contact'] as const

const names = (category: 'product' | 'tool') =>
  products.filter((p) => p.category === category)

function Mail() {
  return <a href={`mailto:${site.email}`}>{site.email}</a>
}

function usePanels(): readonly ReactNode[] {
  const { t } = useLanguage()
  return [
    <>
      <h4>{t.mission.heading}</h4>
      <p>{t.mission.body}</p>
    </>,
    <>
      {t.values.items.map((item) => (
        <div key={item.title}>
          <h4>{item.title}</h4>
          <p>{item.body}</p>
        </div>
      ))}
      {/* A plain link: the inner pages are their own documents. */}
      <p>
        <a href="/values/">{t.teaser.values.cta}</a>
      </p>
    </>,
    <>
      <h4>{t.theName.lead}</h4>
      <p>
        {t.theName.translation}. {t.theName.body}
      </p>
    </>,
    <>
      <h4>{t.home.investorsHeading}</h4>
      <p>{t.home.investorsStudio}</p>
      {(['product', 'tool'] as const).map((category) => (
        <p key={category}>
          <strong>
            {names(category).length} {t.home.investorsCounts[category]}
          </strong>{' '}
          {names(category)
            .map(
              (p) =>
                `${p.name} (${t.products.status[p.status as 'live' | 'beta']})`,
            )
            .join(', ')}
          .
        </p>
      ))}
      <p>
        {t.home.investorsLead} <Mail />
      </p>
    </>,
    <>
      <h4>{t.home.contactHeading}</h4>
      <p>
        {t.home.contactLead} <Mail />
      </p>
      <p>
        <a href={site.social.github} target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
        {' · '}
        <a
          href={site.social.linkedin}
          target="_blank"
          rel="noopener noreferrer"
        >
          LinkedIn
        </a>
      </p>
    </>,
  ]
}

/** Puts the menu's highlight under the selected tab, so it slides there. */
function useHighlight(tab: number, lang: string) {
  const menu = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const el = menu.current!
    const place = () => {
      const button = el.children[tab] as HTMLElement
      el.style.setProperty('--x', `${button.offsetLeft}px`)
      el.style.setProperty('--y', `${button.offsetTop}px`)
      el.style.setProperty('--w', `${button.offsetWidth}px`)
      el.style.setProperty('--h', `${button.offsetHeight}px`)
      el.dataset.highlight = ''
    }
    place()
    const sizes = new ResizeObserver(place)
    sizes.observe(el)
    return () => sizes.disconnect()
  }, [tab, lang])
  return menu
}

export function AboutSlide({
  tab,
  onSelect,
}: {
  tab: number
  onSelect: (index: number) => void
}) {
  const { t, lang } = useLanguage()
  const panels = usePanels()
  const menu = useHighlight(tab, lang)

  return (
    <section className="mh-slide mh-slide--about" data-slide>
      <h3>{site.name}</h3>
      <div className="mh-about">
        <div
          ref={menu}
          className="mh-about__menu"
          role="tablist"
          aria-label={t.home.aboutLabel}
        >
          {KEYS.map((key, i) => (
            <button
              key={key}
              type="button"
              role="tab"
              id={`mh-tab-${key}`}
              aria-controls={`mh-panel-${key}`}
              aria-selected={tab === i}
              onClick={() => onSelect(i)}
            >
              {t.home.tabs[i]}
            </button>
          ))}
        </div>
        <div className="mh-about__body">
          {KEYS.map((key, i) => (
            <div
              key={key}
              role="tabpanel"
              id={`mh-panel-${key}`}
              aria-labelledby={`mh-tab-${key}`}
              hidden={tab !== i}
            >
              {panels[i]}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
