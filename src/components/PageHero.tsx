import { Backers } from './Backers'

/** Top of every inner page: the dark panel with eyebrow, h1 and lede, then the backers. */
export function PageHero({
  eyebrow,
  heading,
  lede,
}: {
  eyebrow: string
  heading: string
  lede: string
}) {
  return (
    <>
      <section className="pg-hero" aria-labelledby="page-h">
        <p className="pg-eyebrow">{eyebrow}</p>
        <h1 id="page-h">{heading}</h1>
        <p>{lede}</p>
      </section>
      <Backers />
    </>
  )
}
