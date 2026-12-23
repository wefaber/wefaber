import type { ReactNode } from 'react'
import { useRouter } from '../../router/router-context'

export interface SectionItem {
  readonly id: string
  readonly title: string
  readonly body: ReactNode
}

/**
 * Left menu (tabs on a phone), one section at a time, chosen by the URL hash.
 * The prerender shows every section, so the page reads whole without JavaScript.
 */
export function Sections({
  label,
  items,
}: {
  label: string
  items: readonly SectionItem[]
}) {
  const { hash } = useRouter()
  const all = typeof window === 'undefined'
  const active = items.find((i) => `#${i.id}` === hash)?.id ?? items[0]?.id

  return (
    <section className="section page-auto brand-body" aria-label={label}>
      <div className="wrap brand-sections">
        <nav className="brand-menu" aria-label={label}>
          {items.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={item.id === active ? 'true' : undefined}
            >
              {item.title}
            </a>
          ))}
        </nav>
        <div>
          {items.map((item) => (
            <div
              key={item.id}
              id={item.id}
              className="brand-section"
              hidden={!all && item.id !== active}
            >
              <h2>{item.title}</h2>
              {item.body}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
