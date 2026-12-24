import { PageHero } from '../components/PageHero'
import { Sections } from '../components/Sections'
import { useLanguage } from '../i18n/language-context'

/** A word with the stem it shares with the other one highlighted. */
function StemWord({ word, stem }: { word: string; stem: string }) {
  const [before, ...after] = word.split(stem)
  if (!after.length) return word
  return (
    <>
      {before}
      <em>{stem}</em>
      {after.join(stem)}
    </>
  )
}

export function ValuesPage() {
  const { t } = useLanguage()
  const page = t.pages['/values']
  const n = t.theName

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
          {
            id: 'mission',
            title: t.home.tabs[0]!,
            body: (
              <>
                <h2>{t.mission.heading}</h2>
                <p>{t.mission.body}</p>
              </>
            ),
          },
          {
            id: 'name',
            title: t.home.tabs[2]!,
            body: (
              <>
                <p className="pg-word" aria-hidden="true">
                  <StemWord word={n.mark} stem={n.stem} />
                  <br />
                  <StemWord word={n.derived} stem={n.stem} />
                </p>
                <p className="pg-note">{n.translation}</p>
                <h2>{n.lead}</h2>
                <p>{n.body}</p>
              </>
            ),
          },
          {
            id: 'values',
            title: t.home.tabs[1]!,
            body: (
              <>
                <h2>{t.values.heading}</h2>
                {t.values.items.map((item) => (
                  <div key={item.title}>
                    <h3>{item.title}</h3>
                    <p>{item.body}</p>
                  </div>
                ))}
              </>
            ),
          },
        ]}
      />
    </>
  )
}
