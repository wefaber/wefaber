import { motion, useReducedMotion } from 'motion/react'
import { useLanguage } from '../../i18n/language-context'
import { products } from '../../content/products'
import { Link } from '../../router/Link'
import { ArrowUpRightIcon, HIVE } from '../Brand'
import { Rise } from '../motion/Rise'

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const

export function Hero() {
  const { t } = useLanguage()
  const reduced = useReducedMotion()
  const jobit = products.find((product) => product.slug === 'jobit')

  return (
    <>
      <section className="mx-auto max-w-[1240px] px-5 pt-8 pb-0 sm:px-8 sm:pt-12 sm:pb-8">
        <Rise>
          <h1 className="display-tight text-hero-sm text-ink sm:text-[clamp(54px,6.55vw,94px)]">
            {t.hero.headline}
          </h1>
        </Rise>

        <div className="mt-5 grid grid-cols-1 items-center gap-8 sm:mt-10 lg:grid-cols-12">
          <Rise delay={0.1} className="lg:col-span-7">
            <p className="max-w-[600px] text-base leading-[1.62] text-ink-700 sm:text-lead">
              {t.hero.lede}
            </p>
            <div className="mt-6 flex items-center gap-2.5 sm:mt-7 sm:gap-3">
              {jobit && (
                <a
                  href={jobit.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-ink px-5 text-sm font-semibold text-cream transition-colors duration-200 hover:bg-ink-700 sm:flex-initial sm:px-6"
                >
                  {t.hero.ctaPrimary}
                  <ArrowUpRightIcon size={15} />
                </a>
              )}
              <Link
                to="/#values"
                className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full border border-ink/15 px-5 text-sm font-semibold text-ink transition-colors duration-200 hover:border-ink/35 hover:bg-ink/5 sm:flex-initial sm:px-6"
              >
                {t.hero.ctaSecondary}
              </Link>
            </div>
          </Rise>

          <Rise delay={0.16} className="lg:col-span-5">
            <motion.div
              whileHover={reduced ? undefined : { scale: 1.012 }}
              transition={{ duration: 0.18, ease: EASE_OUT_EXPO }}
              className="overflow-hidden rounded-card bg-lime-600 sm:rounded-tile"
            >
              <img src={HIVE.tileWide} alt="" className="block w-full" />
            </motion.div>
          </Rise>
        </div>
      </section>

      <div
        aria-hidden="true"
        className="mx-auto mt-6 max-w-[1240px] px-5 sm:mt-0 sm:px-8 sm:pt-2 sm:pb-14"
      >
        <img
          src={HIVE.days}
          alt=""
          className="block h-[64px] w-full object-contain sm:h-auto"
        />
      </div>
    </>
  )
}
