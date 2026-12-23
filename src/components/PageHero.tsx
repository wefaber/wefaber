import { Reveal } from './motion/Reveal'

/** Top band of every route other than home: eyebrow, h1 and lede, same type scale as the home hero. */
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
    <section className="mx-auto max-w-6xl px-5 pt-32 pb-12 sm:px-6 sm:pt-40 sm:pb-16">
      <Reveal className="label-mono text-ink-500">{eyebrow}</Reveal>

      <Reveal delay={0.08}>
        <h1 className="mt-5 max-w-4xl text-3xl leading-[1.1] font-bold tracking-[-0.025em] text-ink sm:text-4xl md:text-[2.75rem]">
          {heading}
        </h1>
      </Reveal>

      <Reveal delay={0.14}>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-700 sm:text-lg">
          {lede}
        </p>
      </Reveal>
    </section>
  )
}
