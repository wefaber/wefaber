import { Sections } from '../components/brand/Sections'
import { techAvoid, techGroups } from '../content/tech'
import { useLanguage } from '../i18n/language-context'

function Entries({
  items,
}: {
  items: readonly { readonly name: string; readonly why: string }[]
}) {
  return (
    <ul className="brand-rows">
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

  return (
    <Sections
      label={t.pages['/tech'].eyebrow}
      items={[
        ...techGroups.map((group) => ({
          id: group.id,
          title: group.title[lang],
          body: (
            <Entries
              items={group.entries.map((e) => ({
                name: e.name,
                why: e.why[lang],
              }))}
            />
          ),
        })),
        {
          id: 'avoid',
          title: t.techPage.avoidHeading,
          body: (
            <>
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
  )
}
