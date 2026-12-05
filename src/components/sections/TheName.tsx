import { motion, useReducedMotion } from 'motion/react'
import { CornerDownRight } from 'lucide-react'
import { useLanguage } from '../../i18n/language-context'
import { Reveal } from '../motion/Reveal'

/**
 * Splits a word around a shared stem so it can be highlighted in place.
 * Returns the three parts; the middle one is the stem itself.
 */
function splitOnStem(word: string, stem: string): [string, string, string] {
  const at = word.indexOf(stem)
  if (at === -1) return [word, '', '']
  return [word.slice(0, at), stem, word.slice(at + stem.length)]
}

function StemWord({ word, stem }: { word: string; stem: string }) {
  const [before, matched, after] = splitOnStem(word, stem)
  return (
    <>
      <span className="text-cream/45">{before}</span>
      <span className="text-lime">{matched}</span>
      <span className="text-cream/45">{after}</span>
    </>
  )
}

/** The name's derivation on a flat ink panel. One surface, no glow, no texture. */
export function TheName() {
  const { t } = useLanguage()
  const reduced = useReducedMotion()
  const n = t.theName

  return (
    <section id="the-name" className="scroll-mt-24 px-4 py-10 sm:px-6 sm:py-16">
      <div className="on-ink mx-auto max-w-7xl rounded-site bg-ink px-5 py-20 sm:px-12 sm:py-28 lg:px-20 lg:py-32">
        {/* The derivation, drawn rather than explained. */}
        <div>
          <Reveal>
            <p
              className="display-tight leading-none"
              style={{ fontSize: 'clamp(1.35rem, 6.6vw, 6.5rem)' }}
            >
              <StemWord word={n.mark} stem={n.stem} />
            </p>
          </Reveal>

          {/*
            Derivation marker. Deliberately not aligned to the stem: FAB sits
            at a different offset in each language (WEFABER/FABRICAMOS vs
            WEFABER/WE FABRICATE), so a pointer would only line up in one.
          */}
          <div
            className="flex h-12 items-center gap-3 sm:h-16"
            aria-hidden="true"
          >
            <motion.span
              initial={reduced ? undefined : { scaleY: 0 }}
              whileInView={reduced ? undefined : { scaleY: 1 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{
                duration: 0.5,
                delay: 0.2,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="block h-full w-[2px] origin-top bg-lime"
            />
            <motion.span
              initial={reduced ? undefined : { opacity: 0, x: -6 }}
              whileInView={reduced ? undefined : { opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, delay: 0.45 }}
              className="text-lime"
            >
              <CornerDownRight size={18} strokeWidth={2.2} />
            </motion.span>
          </div>

          <Reveal delay={0.35}>
            <p
              className="display-tight leading-none"
              style={{ fontSize: 'clamp(1.35rem, 6.6vw, 6.5rem)' }}
            >
              <StemWord word={n.derived} stem={n.stem} />
            </p>
          </Reveal>

          <Reveal delay={0.45}>
            <p className="label-mono mt-8 text-cream/55">{n.translation}</p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-10 border-t border-cream/12 pt-12 sm:mt-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <Reveal>
            <h2 className="text-2xl leading-[1.15] font-bold tracking-[-0.02em] text-cream sm:text-3xl">
              {n.lead}
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-cream/65 sm:text-lg">
              {n.body}
            </p>
          </Reveal>

          <Reveal delay={0.18}>
            <span className="label-mono flex items-center gap-2 text-cream/50">
              {n.outputsLabel}
            </span>
            <ul className="mt-5">
              {n.outputs.map((item) => (
                <li
                  key={item}
                  className="border-b border-cream/10 py-3.5 font-medium text-cream first:border-t first:border-cream/10"
                >
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
