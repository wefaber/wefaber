import { useLanguage } from '../i18n/language-context'
import { Link } from '../router/Link'

export function NotFoundPage() {
  const { t } = useLanguage()

  return (
    <section className="mx-auto flex max-w-6xl flex-col items-start px-5 pt-40 pb-28 sm:px-6 sm:pt-48">
      <p className="label-mono text-ink-500">404</p>
      <h1 className="mt-5 text-3xl leading-[1.1] font-bold tracking-[-0.025em] text-ink sm:text-4xl">
        {t.notFound.heading}
      </h1>
      <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-700 sm:text-lg">
        {t.notFound.body}
      </p>
      <Link
        to="/"
        className="mt-10 inline-flex items-center rounded-site bg-ink px-6 py-3.5 text-sm font-semibold text-cream transition-colors hover:bg-ink-700"
      >
        {t.notFound.cta}
      </Link>
    </section>
  )
}
