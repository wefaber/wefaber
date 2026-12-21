import { useLanguage } from '../i18n/language-context'
import { PageHero } from '../components/PageHero'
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

      <section className="section page-auto" aria-label={page.eyebrow}>
        <div className="wrap">
          <div className="page-body">
            {techGroups.map((group) => (
              <div className="page-block" key={group.id}>
                <h2 id={group.id}>{group.title[lang]}</h2>
                <ul>
                  {group.entries.map((entry) => (
                    <li key={entry.name}>
                      <span className="mono">{entry.name}</span>
                      <p className="t-body">{entry.why[lang]}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div className="page-block">
              <div>
                <h2 id="avoid">{t.techPage.avoidHeading}</h2>
                <p className="t-small">{t.techPage.avoidIntro}</p>
              </div>
              <ul>
                {techAvoid.map((item) => (
                  <li key={item.name.en}>
                    <span className="mono">{item.name[lang]}</span>
                    <p className="t-body">{item.why[lang]}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
