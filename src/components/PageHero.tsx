/** Top band of every route other than home: eyebrow, h1 and lede. */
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
    <section className="section page-auto page-hero" aria-labelledby="page-h">
      <div className="wrap">
        <div className="section-head">
          <p className="t-label">{eyebrow}</p>
          <h1 id="page-h">{heading}</h1>
          <p>{lede}</p>
        </div>
      </div>
    </section>
  )
}
