import { Sections } from '../components/brand/Sections'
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
  const n = t.theName

  return (
    <Sections
      label={t.pages['/values'].eyebrow}
      items={[
        {
          id: 'mission',
          title: t.home.tabs[0]!,
          body: (
            <>
              <p className="brand-lead">{t.mission.heading}</p>
              <p>{t.mission.body}</p>
            </>
          ),
        },
        {
          id: 'name',
          title: t.home.tabs[2]!,
          body: (
            <>
              <p className="brand-word" aria-hidden="true">
                <StemWord word={n.mark} stem={n.stem} />
                <br />
                <StemWord word={n.derived} stem={n.stem} />
              </p>
              <p>{n.translation}</p>
              <p className="brand-lead">{n.lead}</p>
              <p>{n.body}</p>
            </>
          ),
        },
        {
          id: 'values',
          title: t.home.tabs[1]!,
          body: (
            <>
              <p className="brand-lead">{t.values.heading}</p>
              <ul className="brand-rows">
                {t.values.items.map((item) => (
                  <li key={item.title}>
                    <h3>{item.title}</h3>
                    <p>{item.body}</p>
                  </li>
                ))}
              </ul>
            </>
          ),
        },
      ]}
    />
  )
}
