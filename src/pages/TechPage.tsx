import { PageHero } from '../components/PageHero'
import { Sections } from '../components/Sections'
import { techAvoid, techGroups } from '../content/tech'
import { useLanguage } from '../i18n/language-context'

function Entries({
  items,
}: {
  items: readonly { readonly name: string; readonly why: string }[]
}) {
  return (
    <ul>
      {items.map((item) => (
        <li key={item.name}>
          <h3>{item.name}</h3>
          <p>{item.why}</p>
        </li>
      ))}
    </ul>
  )
}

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
      <Sections
        label={page.eyebrow}
        items={[
          ...techGroups.map((group) => ({
            id: group.id,
            title: group.title[lang],
            body: (
              <>
                <h2>{group.title[lang]}</h2>
                <Entries
                  items={group.entries.map((e) => ({
                    name: e.name,
                    why: e.why[lang],
                  }))}
                />
              </>
            ),
          })),
          {
            id: 'avoid',
            title: t.techPage.avoidHeading,
            body: (
              <>
                <h2>{t.techPage.avoidHeading}</h2>
                <p>{t.techPage.avoidIntro}</p>
                <Entries
                  items={techAvoid.map((item) => ({
                    name: item.name[lang],
                    why: item.why[lang],
                  }))}
                />
              </>
            ),
          },
        ]}
      />
    </>
  )
}
