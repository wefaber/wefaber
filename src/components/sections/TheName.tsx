import type { ReactNode } from 'react'
import { useLanguage } from '../../i18n/language-context'

/**
 * Splits a word around a shared stem so it can be highlighted in place.
 * Returns the three parts; the middle one is the stem itself.
 */
function splitOnStem(word: string, stem: string): [string, string, string] {
  const at = word.indexOf(stem)
  if (at === -1) return [word, '', '']
  return [word.slice(0, at), stem, word.slice(at + stem.length)]
}

function StemWord({ word, stem }: { word: string; stem: string }): ReactNode {
  const [before, matched, after] = splitOnStem(word, stem)
  return (
    <>
      <span className="is-dim">{before}</span>
      <span className="is-accent">{matched}</span>
      <span className="is-dim">{after}</span>
    </>
  )
}

/** The name's derivation on one flat ink slab, on /values. */
export function TheName() {
  const { t } = useLanguage()
  const n = t.theName

  return (
    <section className="section page-auto" aria-labelledby="name-h">
      <div className="wrap">
        <div className="name-slab">
          <p className="name-slab__word" aria-hidden="true">
            <StemWord word={n.mark} stem={n.stem} />
          </p>
          <p className="name-slab__word" aria-hidden="true">
            <StemWord word={n.derived} stem={n.stem} />
          </p>
          <p className="name-slab__translation">{n.translation}</p>
          <h2 className="name-slab__lead" id="name-h">
            {n.lead}
          </h2>
          <p className="name-slab__body">{n.body}</p>
        </div>
      </div>
    </section>
  )
}
