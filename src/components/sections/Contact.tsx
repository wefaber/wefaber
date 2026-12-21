import { ArrowUpRight } from 'lucide-react'
import { useLanguage } from '../../i18n/language-context'
import { site } from '../../config/site'
import { Reveal, RevealGroup, RevealItem } from '../motion/Reveal'

interface Channel {
  readonly label: string
  readonly value: string
  readonly href: string
  readonly external: boolean
}

export function Contact() {
  const { t } = useLanguage()

  const channels: readonly Channel[] = [
    {
      label: t.contact.emailLabel,
      value: site.email,
      href: `mailto:${site.email}`,
      external: false,
    },
    {
      label: t.contact.githubLabel,
      value: site.social.github.replace('https://', ''),
      href: site.social.github,
      external: true,
    },
    {
      label: t.contact.linkedinLabel,
      value: site.social.linkedin.replace('https://www.', ''),
      href: site.social.linkedin,
      external: true,
    },
  ]

  return (
    <section
      id="contact"
      className="mx-auto max-w-6xl scroll-mt-24 px-5 pt-12 pb-20 sm:px-6 sm:pb-28"
    >
      <Reveal>
        <h2 className="max-w-3xl text-3xl leading-[1.1] font-bold tracking-[-0.025em] text-ink sm:text-4xl md:text-[2.75rem]">
          {t.contact.heading}
        </h2>
      </Reveal>

      <Reveal delay={0.08}>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-700 sm:text-lg">
          {t.contact.body}
        </p>
      </Reveal>

      <RevealGroup as="ul" className="mt-12 border-t border-ink/10 sm:mt-14">
        {channels.map(({ label, value, href, external }) => (
          <RevealItem as="li" key={label} className="border-b border-ink/10">
            <a
              href={href}
              {...(external
                ? { target: '_blank', rel: 'noopener noreferrer' }
                : {})}
              className="group flex items-center justify-between gap-6 py-5 transition-colors"
            >
              <span className="label-mono text-ink-500">{label}</span>
              <span className="flex min-w-0 items-center gap-2 font-medium break-all text-ink">
                {value}
                <ArrowUpRight
                  size={16}
                  strokeWidth={2.2}
                  aria-hidden="true"
                  className="shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </span>
            </a>
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  )
}
