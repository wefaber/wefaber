import { motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { useLanguage } from '../../i18n/language-context'
import { products } from '../../content/products'
import { Link } from '../../router/Link'
import { HiveStrip } from '../hive/HiveStrip'
import { LAB } from '../../hive'

const EASE = [0.16, 1, 0.3, 1] as const

export function Hero() {
  const { t } = useLanguage()
  const reduced = useReducedMotion()
  const jobit = products.find((p) => p.slug === 'jobit')

  /** One orchestrated load sequence; every element derives its delay from here. */
  const rise = (delay: number) => ({
    initial: reduced ? undefined : { opacity: 0, y: 26 },
    animate: reduced ? undefined : { opacity: 1, y: 0 },
    transition: { duration: 0.85, delay, ease: EASE },
  })

  return (
    <section id="top" className="mx-auto max-w-6xl px-5 pt-32 sm:px-6 sm:pt-40">
      {/*
        Druk Text Wide is far wider per character than a normal face. The h1 is
        a full sentence now, so its size is set by the vw term: 20px floor keeps
        the longest word ("MYCHECKLIST.") inside 375px, and 5.25rem caps it on
        wide screens. text-wrap: balance avoids a single word left on its line.
      */}
      <motion.h1
        {...rise(0.15)}
        className="display-tight max-w-5xl text-ink"
        style={{ fontSize: 'clamp(1.5rem, 7vw, 5.25rem)', textWrap: 'balance' }}
      >
        {t.hero.headline}
      </motion.h1>

      <div className="mt-10 flex flex-col gap-8 sm:mt-14 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
        <motion.p
          {...rise(0.3)}
          className="max-w-xl text-base leading-relaxed text-ink-700 sm:text-lg"
        >
          {t.hero.lede}
        </motion.p>

        <motion.div
          {...rise(0.4)}
          className="flex shrink-0 flex-wrap items-center gap-3"
        >
          {jobit && (
            <a
              href={jobit.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-site bg-ink px-6 py-3.5 text-sm font-semibold text-cream transition-colors hover:bg-ink-700"
            >
              {t.hero.ctaPrimary}
              <span className="sr-only"> {t.products.newTab}</span>
              <ArrowUpRight
                size={17}
                strokeWidth={2.2}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          )}
          <Link
            to="/tech"
            className="inline-flex items-center gap-2 rounded-site border border-ink/15 px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-ink/35 hover:bg-ink/5"
          >
            {t.hero.ctaSecondary}
          </Link>
        </motion.div>
      </div>

      {/* Hero band ("En wefaber.net" lab): the real 80-day hive in pulse, under the CTAs. */}
      <div className="mt-5">
        <HiveStrip lattice={LAB} anim="pulse" seed={1} />
      </div>
    </section>
  )
}
