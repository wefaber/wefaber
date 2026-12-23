import { BrandHero } from '../components/brand/BrandHero'
import { site } from '../config/site'
import { mailto } from '../content/mailto'
import { useLanguage } from '../i18n/language-context'

/** One address, one button per topic with its own subject. No form: nothing to store. */
export function ContactPage() {
  const { t } = useLanguage()
  const c = t.brand.contact

  return (
    <>
      <BrandHero route="/contacto" />
      <section
        className="section page-auto brand-body"
        aria-label={t.pages['/contacto'].eyebrow}
      >
        <div className="wrap">
          <p className="t-lead">
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </p>
          <ul className="brand-grid">
            {c.topics.map((topic) => (
              <li className="card" key={topic.title}>
                <h2 className="t-h3">{topic.title}</h2>
                <p>{topic.body}</p>
                <a className="btn btn--secondary" href={mailto(topic.subject)}>
                  {topic.action}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
