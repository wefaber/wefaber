import { useLanguage } from '../../i18n/language-context'
import { site } from '../../config/site'
import { Link } from '../../router/Link'
import { HIVE } from '../Brand'
import { Logo } from '../Logo'

export function Footer() {
  const { t } = useLanguage()
  const year = new Date().getFullYear()

  return (
    <>
      <footer className="mx-auto max-w-[1240px] px-5 pt-12 pb-8 sm:px-8 lg:pt-0 lg:pb-10">
        <div className="flex flex-col gap-8 border-t border-ink/10 pt-10 sm:flex-row sm:items-start sm:justify-between sm:gap-10">
          <div className="max-w-[280px]">
            <Link
              to="/"
              className="inline-flex min-h-11 items-center rounded-full transition-opacity hover:opacity-70"
            >
              <Logo />
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-ink-500 lg:mt-4">
              {t.footer.tagline}
            </p>
          </div>

          <nav
            aria-label={t.footer.sitemapLabel}
            className="flex gap-12 sm:gap-16"
          >
            {t.footer.groups.map((group) => (
              <div key={group.label}>
                <p className="label-mono text-ink-400">{group.label}</p>
                <ul className="mt-3 flex flex-col gap-2">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        to={link.href}
                        className="text-small font-medium text-ink-700 transition-colors hover:text-ink lg:text-sm"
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

        <div className="mt-9 flex flex-col gap-1.5 border-t border-ink/10 pt-5 lg:mt-10 lg:flex-row lg:items-center lg:justify-between">
          <p className="label-mono text-ink-400">
            © {year} {site.legalName.toUpperCase()}. {t.footer.rights}
          </p>
        </div>
      </footer>

      <div aria-hidden="true" className="relative overflow-hidden">
        <img
          src={HIVE.footer}
          alt=""
          className="block w-[140%] max-w-none -ml-[20%] translate-y-[28%]"
        />
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 backdrop-blur-[6px] [mask-image:linear-gradient(to_right,black,transparent)] [-webkit-mask-image:linear-gradient(to_right,black,transparent)]" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 backdrop-blur-[6px] [mask-image:linear-gradient(to_left,black,transparent)] [-webkit-mask-image:linear-gradient(to_left,black,transparent)]" />
      </div>
    </>
  )
}
