import { site } from '../config/site'
import { mailto } from '../content/mailto'
import { useLanguage } from '../i18n/language-context'

/** One address, one button per topic with its own subject. No form: nothing to store. */
export function ContactPage() {
  const { t } = useLanguage()
  const c = t.brand.contact

  return (
    <>
      <p className="brand-lead brand-address">
        <a href={`mailto:${site.email}`}>{site.email}</a>
      </p>
      <ul className="brand-grid">
        {c.topics.map((topic) => (
          <li className="brand-card" key={topic.title}>
            <h2>{topic.title}</h2>
            <p>{topic.body}</p>
            <a
              className="brand-btn brand-btn--line"
              href={mailto(topic.subject)}
            >
              {topic.action}
            </a>
          </li>
        ))}
      </ul>
    </>
  )
}
