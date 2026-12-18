import { absoluteUrl, site } from '../config/site.ts'
import { copy, type Language } from '../content/copy.ts'
import { canonicalPath, type Route } from '../router/routes.ts'

export interface PageMeta {
  readonly title: string
  readonly description: string
  /** Absolute URL of the page. Null for pages that must not be indexed. */
  readonly canonical: string | null
  readonly robots: string
}

const INDEXABLE = 'index, follow, max-image-preview:large'

/**
 * Per-route title, description and canonical. Pure data, no React, so the
 * build-time prerender and the client SEO component read the same values.
 */
export function pageMeta(route: Route | null, lang: Language): PageMeta {
  const t = copy[lang]

  if (route === null) {
    return {
      title: t.notFound.title,
      description: t.meta.description,
      canonical: null,
      robots: 'noindex, follow',
    }
  }
  if (route === '/') {
    return {
      title: t.meta.title,
      description: t.meta.description,
      canonical: absoluteUrl('/'),
      robots: INDEXABLE,
    }
  }

  const page = t.pages[route]
  return {
    title: page.title,
    description: page.description,
    canonical: absoluteUrl(canonicalPath(route)),
    robots: INDEXABLE,
  }
}

const ORGANIZATION_ID = `${site.url}/#organization`
const WEBSITE_ID = `${site.url}/#website`
const PERSON_ID = `${site.url}/#person`
const FOUNDER_URL = 'https://facupresa.com'
/** The founder's public profiles, as published on his own site. */
const FOUNDER_PROFILES = [
  'https://github.com/fakusys',
  'https://linkedin.com/in/fakusys',
  'https://x.com/faku_sys',
]

/**
 * Schema.org graph shared by every indexable route: the studio (Organization),
 * the site (WebSite) and its founder (Person). The page's own URL is the
 * canonical link; nothing here is route-specific.
 */
export function siteGraph(lang: Language) {
  const t = copy[lang]
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': ORGANIZATION_ID,
        name: site.name,
        legalName: site.legalName,
        alternateName: site.formerName,
        url: site.url,
        logo: absoluteUrl('/favicon.png'),
        image: absoluteUrl(site.ogImage),
        email: site.email,
        description: t.meta.description,
        foundingLocation: {
          '@type': 'Place',
          address: {
            '@type': 'PostalAddress',
            addressLocality: site.foundingLocation,
            addressCountry: site.foundingCountry,
          },
        },
        knowsAbout: [
          'Software development',
          'Applied artificial intelligence',
          'Research and development',
          'React',
          'TypeScript',
          'Node.js',
        ],
        sameAs: [site.social.github, site.social.linkedin],
        founder: { '@id': PERSON_ID },
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'business enquiries',
          email: site.email,
          availableLanguage: ['English', 'Spanish'],
        },
      },
      {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        url: `${site.url}/`,
        name: site.name,
        description: t.meta.description,
        inLanguage: ['en', 'es'],
        publisher: { '@id': ORGANIZATION_ID },
      },
      {
        '@type': 'Person',
        '@id': PERSON_ID,
        name: 'Facundo Presa',
        url: FOUNDER_URL,
        jobTitle: 'Founder',
        sameAs: FOUNDER_PROFILES,
        worksFor: { '@id': ORGANIZATION_ID },
      },
    ],
  }
}

/** Escapes the sequences that could terminate the surrounding <script> block. */
export function serializeJsonLd(data: object): string {
  return JSON.stringify(data).replace(/</g, '\u003c')
}
