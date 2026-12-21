import { useLanguage } from '../../i18n/language-context'
import { site } from '../../config/site'
import { ArrowUpRightIcon } from '../Brand'

/** Strips protocol and www so the row shows the same address the mockup uses. */
function displayUrl(url: string): string {
  return url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')
}

export function Contact() {
  const { t } = useLanguage()
  const rows = [
    {
      label: t.contact.emailLabel,
      value: site.email,
      href: `mailto:${site.email}`,
      external: false,
    },
    {
      label: t.contact.githubLabel,
      value: displayUrl(site.social.github),
      href: site.social.github,
      external: true,
    },
    {
      label: t.contact.linkedinLabel,
      value: displayUrl(site.social.linkedin),
      href: site.social.linkedin,
      external: true,
    },
  ]

  return (
    <section
      id="contact"
      className="mx-auto max-w-[1240px] scroll-mt-24 px-5 sm:px-8 lg:pt-6 lg:pb-16"
    >
      <div className="mt-8 rounded-tile bg-ink p-6 text-cream lg:mt-0 lg:grid lg:grid-cols-12 lg:items-center lg:gap-12 lg:rounded-sheet lg:px-12 lg:py-14">
        <div className="lg:col-span-6">
          <h2 className="text-title-lg leading-[1.1] font-extrabold tracking-[-0.03em] text-cream lg:text-display-sm lg:leading-[1.08]">
            {t.contact.heading}
          </h2>
          <p className="mt-3 text-copy-sm leading-relaxed text-cream/70 lg:mt-4 lg:max-w-[400px] lg:text-lg">
            {t.contact.body}
          </p>
        </div>
        <div className="mt-6 flex flex-col gap-2 lg:col-span-6 lg:mt-0 lg:gap-2.5">
          {rows.map((row) => (
            <a
              key={row.label}
              href={row.href}
              target={row.external ? '_blank' : undefined}
              rel={row.external ? 'noopener noreferrer' : undefined}
              className="group flex flex-col gap-1 rounded-nav-sm border border-cream/12 bg-cream/[0.045] px-4 py-3.5 transition-colors duration-200 hover:bg-cream/10 lg:flex-row lg:items-center lg:justify-between lg:rounded-nav lg:px-6 lg:py-4"
            >
              <span className="label-mono text-cream/55">{row.label}</span>
              <span className="flex items-center justify-between gap-2 text-sm font-medium text-cream lg:justify-start lg:text-base">
                {row.value}
                <ArrowUpRightIcon size={14} />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
