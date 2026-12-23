import { useLanguage } from '../../i18n/language-context'
import { SectionHeader } from '../SectionHeader'
import { Reveal } from '../motion/Reveal'

export function Mission() {
  const { t } = useLanguage()

  return (
    <section
      id="mission"
      className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20 sm:px-6 sm:py-28"
    >
      <SectionHeader heading={t.mission.heading} />
      <Reveal delay={0.12}>
        <p className="mt-8 max-w-3xl text-base leading-relaxed text-ink-700 sm:text-lg">
          {t.mission.body}
        </p>
      </Reveal>
    </section>
  )
}
