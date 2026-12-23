import { Braces, BriefcaseBusiness } from 'lucide-react'
import { useLanguage } from '../../i18n/language-context'
import { products } from '../../content/products'
import { site } from '../../config/site'
import { Link } from '../../router/Link'
import { Logo } from '../Logo'
import { HiveStrip } from '../hive/HiveStrip'
import { DIVIDER } from '../hive/lattices'

/** "Open JobIt": the page's main action, drawn as the primary button with the kit's arrow. */
function PrimaryArrow() {
  return (
    <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
      <path className="m-arrow__stem" d="M1 6h8" />
      <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
    </svg>
  )
}

/**
 * The close and the footer in one section (footer.closing): row 1 the closing call with the
 * main action across the wrap, row 2 the site map, the Hive strip and the legal row.
 */
export function Footer() {
  const { t } = useLanguage()
  const year = new Date().getFullYear()
  const jobit = products.find((p) => p.slug === 'jobit')

  return (
    <footer className="footer closing" id="contact" aria-labelledby="close-h">
      <div className="wrap">
        <div className="closing__cta close--type">
          <div className="section-head">
            <h2 id="close-h">{t.contact.heading}</h2>
            <p>{t.contact.body}</p>
          </div>
          {jobit && (
            <a
              className="btn btn--primary btn--xl btn--wide"
              href={jobit.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t.hero.ctaPrimary}
              <PrimaryArrow />
            </a>
          )}
        </div>

        <div className="closing__links">
          <div className="grid">
            <div className="span-4 stack-4">
              <Link to="/" className="nav__logo">
                <Logo />
              </Link>
              <p className="footer__lede">{t.footer.tagline}</p>
            </div>
            {t.footer.groups.map((group) => (
              <div className="span-2 footer__col" key={group.label}>
                <h3>{group.label}</h3>
                <ul>
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link to={link.href}>{link.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="span-4 footer__col footer__contact">
              <h3>{t.contact.emailLabel}</h3>
              <ul>
                <li>
                  <a href={`mailto:${site.email}`}>{site.email}</a>
                </li>
                <li>
                  <a
                    href={site.social.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub
                  </a>
                </li>
                <li>
                  <a
                    href={site.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    LinkedIn
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer-strip">
            <HiveStrip
              lattice={DIVIDER}
              anim="row"
              seed={23}
              pauseLabel={t.hive.pause}
              playLabel={t.hive.play}
            />
          </div>

          <div className="footer__legal">
            <span>
              © {year} {site.legalName}. {t.footer.rights}
            </span>
            <div className="socials">
              <a
                href={site.social.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${site.name} on GitHub`}
              >
                <Braces size={16} strokeWidth={1.9} aria-hidden="true" />
              </a>
              <a
                href={site.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${site.name} on LinkedIn`}
              >
                <BriefcaseBusiness
                  size={16}
                  strokeWidth={1.9}
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
