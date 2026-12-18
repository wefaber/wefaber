import { useLayoutEffect } from 'react'
import { Helmet } from 'react-helmet-async'
import { absoluteUrl, site } from '../config/site'
import { useLanguage } from '../i18n/language-context'
import { useRouter } from '../router/router-context'
import { pageMeta, serializeJsonLd, siteGraph } from '../seo/meta'
import { copy } from '../content/copy'

export function SEO() {
  const { lang } = useLanguage()
  const { route } = useRouter()

  // index.html and the prerender step ship a static copy of these tags for
  // scrapers that do not run JS. Under React 19 the tags below are hoisted by
  // appending, with no dedupe against that static set, so drop it once ours
  // are in the document. Runs after the first paint of this component.
  useLayoutEffect(() => {
    for (const el of document.head.querySelectorAll('[data-static-seo]')) {
      el.remove()
    }
  }, [])

  const meta = pageMeta(route, lang)
  const ogImage = absoluteUrl(site.ogImage)
  const alternateLocale = copy[lang === 'en' ? 'es' : 'en'].meta.ogLocale

  return (
    <Helmet>
      <html lang={lang} />

      <title>{meta.title}</title>
      <meta name="description" content={meta.description} />
      {meta.canonical && <link rel="canonical" href={meta.canonical} />}
      <meta name="robots" content={meta.robots} />

      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={site.name} />
      <meta property="og:title" content={meta.title} />
      <meta property="og:description" content={meta.description} />
      {meta.canonical && <meta property="og:url" content={meta.canonical} />}
      <meta property="og:locale" content={copy[lang].meta.ogLocale} />
      <meta property="og:locale:alternate" content={alternateLocale} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:type" content={site.ogImageType} />
      <meta property="og:image:width" content={String(site.ogImageWidth)} />
      <meta property="og:image:height" content={String(site.ogImageHeight)} />
      <meta
        property="og:image:alt"
        content={`${site.name}. ${copy[lang].hero.headline}`}
      />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={meta.title} />
      <meta name="twitter:description" content={meta.description} />
      <meta name="twitter:image" content={ogImage} />
      <meta
        name="twitter:image:alt"
        content={`${site.name}. ${copy[lang].hero.headline}`}
      />

      <script type="application/ld+json">
        {serializeJsonLd(siteGraph(lang))}
      </script>
    </Helmet>
  )
}
