import { Braces, BriefcaseBusiness } from 'lucide-react'
import { useLanguage } from '../../i18n/language-context'
import { site } from '../../config/site'
import { Link } from '../../router/Link'
import { Logo } from '../Logo'
import { HiveStrip } from '../hive/HiveStrip'
import { FOOTER } from '../hive/lattices'

export function Footer() {
  const { t } = useLanguage()
  const year = new Date().getFullYear()

  return (
    <footer>
      <div className="mx-auto max-w-6xl px-5 pb-12 sm:px-6">
        <div className="flex flex-col gap-10 border-t border-ink/10 pt-10 md:flex-row md:items-start md:justify-between">
          <div>
            <Link
              to="/"
              className="rounded-site transition-opacity hover:opacity-70"
            >
              <Logo />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-500">
              {t.footer.tagline}
            </p>

            <div className="mt-6 flex items-center gap-2">
              <a
                href={site.social.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${site.name} on GitHub`}
                className="rounded-site border border-ink/10 p-2.5 text-ink-700 transition-colors hover:border-ink/30 hover:text-ink"
              >
                <Braces size={17} strokeWidth={1.9} aria-hidden="true" />
              </a>
              <a
                href={site.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${site.name} on LinkedIn`}
                className="rounded-site border border-ink/10 p-2.5 text-ink-700 transition-colors hover:border-ink/30 hover:text-ink"
              >
                <BriefcaseBusiness
                  size={17}
                  strokeWidth={1.9}
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          {/* Grouped route links. The header hides its links on mobile, so this is the full map there. */}
          <nav
            aria-label={t.footer.sitemapLabel}
            className="grid grid-cols-2 gap-8 sm:flex sm:gap-16"
          >
            {t.footer.groups.map((group) => (
              <div key={group.label}>
                <h2 className="label-mono text-ink-400">{group.label}</h2>
                <ul className="mt-3 flex flex-col gap-2.5">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        to={link.href}
                        className="rounded-site text-sm text-ink-700 transition-colors hover:text-ink"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-ink/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="label-mono text-ink-400">
            © {year} {site.legalName}. {t.footer.rights}
          </p>
        </div>
      </div>

      {/* Hive footer strip ("En wefaber.net" lab): a dense 24x5 fungus lattice below the
          copyright line, covering the whole bottom edge to edge on the continuing cream. */}
      <HiveStrip
        lattice={FOOTER}
        anim="fungus"
        seed={23}
        className="mt-2.5 w-full"
      />
      <div className="h-3.5" aria-hidden="true" />
    </footer>
  )
}
