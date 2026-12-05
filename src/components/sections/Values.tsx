import { useLanguage } from '../../i18n/language-context'
import { SectionHeader } from '../SectionHeader'
import { RevealGroup, RevealItem } from '../motion/Reveal'

export function Values() {
  const { t } = useLanguage()

  return (
    <section
      id="values"
      className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20 sm:px-6 sm:py-28"
    >
      <SectionHeader heading={t.values.heading} />

      <RevealGroup as="ul" className="mt-12 sm:mt-14">
        {t.values.items.map((item) => (
          <RevealItem
            as="li"
            key={item.title}
            className="grid gap-3 border-t border-ink/10 py-8 last:border-b md:grid-cols-[16rem_1fr] md:gap-12"
          >
            <h3 className="text-xl font-bold tracking-[-0.02em] text-ink sm:text-2xl">
              {item.title}
            </h3>
            <p className="max-w-2xl text-base leading-relaxed text-ink-700">
              {item.body}
            </p>
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  )
}
