import { useLanguage } from '../i18n/language-context'
import { PageHero } from '../components/PageHero'
import { Reveal } from '../components/motion/Reveal'
import { techAvoid, techGroups } from '../content/tech'

export function TechPage() {
  const { t, lang } = useLanguage()
  const page = t.pages['/tech']

  return (
    <>
      <PageHero
        eyebrow={page.eyebrow}
        heading={page.heading}
        lede={page.lede}
      />

      <section className="mx-auto max-w-6xl px-5 pb-20 sm:px-6 sm:pb-28">
        {techGroups.map((group) => (
          <Reveal
            key={group.id}
            as="section"
            className="grid gap-6 border-t border-ink/10 py-10 md:grid-cols-[16rem_1fr] md:gap-12 md:py-14"
          >
            <h2
              id={group.id}
              className="text-xl font-bold tracking-[-0.02em] text-ink sm:text-2xl"
            >
              {group.title[lang]}
            </h2>
            <ul className="flex flex-col">
              {group.entries.map((entry) => (
                <li
                  key={entry.name}
                  className="grid gap-2 border-b border-ink/8 py-5 first:pt-0 last:border-b-0 last:pb-0 sm:grid-cols-[14rem_1fr] sm:gap-8"
                >
                  <span className="font-mono text-sm font-medium text-ink">
                    {entry.name}
                  </span>
                  <p className="text-[0.95rem] leading-relaxed text-ink-700 sm:text-base">
                    {entry.why[lang]}
                  </p>
                </li>
              ))}
            </ul>
          </Reveal>
        ))}

        <div className="border-t border-ink/10 py-10 md:py-14">
          <div className="grid gap-6 md:grid-cols-[16rem_1fr] md:gap-12">
            <div>
              <h2
                id="avoid"
                className="text-xl font-bold tracking-[-0.02em] text-ink sm:text-2xl"
              >
                {t.techPage.avoidHeading}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-500">
                {t.techPage.avoidIntro}
              </p>
            </div>
            <ul className="flex flex-col">
              {techAvoid.map((item) => (
                <li
                  key={item.name.en}
                  className="grid gap-2 border-b border-ink/8 py-5 first:pt-0 last:border-b-0 last:pb-0 sm:grid-cols-[14rem_1fr] sm:gap-8"
                >
                  <span className="font-mono text-sm font-medium text-ink">
                    {item.name[lang]}
                  </span>
                  <p className="text-[0.95rem] leading-relaxed text-ink-700 sm:text-base">
                    {item.why[lang]}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  )
}
