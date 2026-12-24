import { releases } from '../content/changelog'
import { useLanguage } from '../i18n/language-context'

export function ChangelogPage() {
  const { lang } = useLanguage()
  const day = new Intl.DateTimeFormat(lang, {
    dateStyle: 'long',
    timeZone: 'UTC',
  })

  return (
    <ol className="brand-rows">
      {releases.map((release) => (
        <li key={release.version}>
          <h2>{release.version}</h2>
          <div>
            <time className="mono" dateTime={release.date}>
              {day.format(new Date(release.date))}
            </time>
            <p>{release[lang]}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}
