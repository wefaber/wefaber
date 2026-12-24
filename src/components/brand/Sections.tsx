import type { ReactNode } from 'react'
import { useLanguage } from '../../i18n/language-context'
import { useRouter } from '../../router/router-context'
import { useHighlight } from '../home/highlight'

export interface SectionItem {
  readonly id: string
  readonly title: string
  readonly body: ReactNode
}

/**
 * The home's left menu (a row of pills on a phone), one section at a time, chosen by the URL
 * hash. The prerender shows every section, so the page reads whole without JavaScript.
 */
export function Sections({
  label,
  items,
}: {
  label: string
  items: readonly SectionItem[]
}) {
  const { hash } = useRouter()
  const { lang } = useLanguage()
  const all = typeof window === 'undefined'
  const index = Math.max(
    0,
    items.findIndex((i) => `#${i.id}` === hash),
  )
  const menu = useHighlight(index, lang)

  return (
    <div className="mh-about brand-about">
      <nav ref={menu} className="mh-about__menu" aria-label={label}>
        {items.map((item, i) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            aria-current={i === index ? 'true' : undefined}
          >
            {item.title}
          </a>
        ))}
      </nav>
      <div className="mh-about__body">
        {items.map((item, i) => (
          <section
            key={item.id}
            id={item.id}
            className="brand-section"
            hidden={!all && i !== index}
          >
            <h2>{item.title}</h2>
            {item.body}
          </section>
        ))}
      </div>
    </div>
  )
}
