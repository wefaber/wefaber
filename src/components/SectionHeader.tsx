import { Reveal } from './motion/Reveal'

/** Heading and optional intro for a section. No kicker: a section names itself with its heading. */
export function SectionHeader({
  heading,
  intro,
}: {
  heading: string
  intro?: string
}) {
  return (
    <header className="max-w-3xl">
      <Reveal>
        <h2 className="text-3xl leading-[1.1] font-bold tracking-[-0.025em] text-ink sm:text-4xl md:text-[2.75rem]">
          {heading}
        </h2>
      </Reveal>

      {intro && (
        <Reveal delay={0.08}>
          <p className="mt-5 text-base leading-relaxed text-ink-700 sm:text-lg">
            {intro}
          </p>
        </Reveal>
      )}
    </header>
  )
}
