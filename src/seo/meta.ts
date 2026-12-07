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

/** Organization JSON-LD. Same for every route; the page's own url is the canonical. */
export function organizationSchema(lang: Language) {
  const t = copy[lang]
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: site.name,
    legalName: site.legalName,
    alternateName: site.formerName,
    url: site.url,
    logo: absoluteUrl('/favicon.svg'),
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
    founder: {
      '@type': 'Person',
      name: 'Facundo Presa',
      url: 'https://facupresa.com',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'business enquiries',
      email: site.email,
      availableLanguage: ['English', 'Spanish'],
    },
  }
}

/** Escapes the sequences that could terminate the surrounding <script> block. */
export function serializeJsonLd(data: object): string {
  return JSON.stringify(data).replace(/</g, '\u003c')
}
