/** One topic at a time: a menu on the left (pills on top on a phone). The URL's hash picks it. */
import type { KeyboardEvent, ReactNode } from 'react'
import { useRouter } from '../router/router-context'

export interface Section {
  readonly id: string
  readonly title: string
  readonly body: ReactNode
}

const STEPS: Record<string, number> = {
  ArrowDown: 1,
  ArrowRight: 1,
  ArrowUp: -1,
  ArrowLeft: -1,
}

export function Sections({
  label,
  items,
}: {
  label: string
  items: readonly Section[]
}) {
  const { pathname, hash, navigate } = useRouter()
  const at = Math.max(
    0,
    items.findIndex((s) => `#${s.id}` === hash),
  )
  const select = (i: number) => navigate(`${pathname}#${items[i]!.id}`)

  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    const step = STEPS[e.key]
    if (!step) return
    e.preventDefault()
    const next = (at + step + items.length) % items.length
    select(next)
    ;(e.currentTarget.children[next] as HTMLElement).focus()
  }

  return (
    <div className="pg-sections">
      <div
        className="pg-menu"
        role="tablist"
        aria-label={label}
        onKeyDown={onKeyDown}
      >
        {items.map((item, i) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            id={`tab-${item.id}`}
            aria-controls={`panel-${item.id}`}
            aria-selected={at === i}
            tabIndex={at === i ? 0 : -1}
            onClick={() => select(i)}
          >
            {item.title}
          </button>
        ))}
      </div>
      {items.map((item, i) => (
        <section
          key={item.id}
          className="pg-panel"
          role="tabpanel"
          id={`panel-${item.id}`}
          aria-labelledby={`tab-${item.id}`}
          hidden={at !== i}
        >
          {item.body}
        </section>
      ))}
    </div>
  )
}
