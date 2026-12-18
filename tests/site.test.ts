import { describe, expect, test } from 'bun:test'
import { site } from '../src/config/site.ts'
import { copy } from '../src/content/copy.ts'
import { products } from '../src/content/products.ts'
import {
  ROUTES,
  canonicalPath,
  resolveRoute,
  splitHref,
} from '../src/router/routes.ts'
import { buildLlmsFull } from '../src/seo/llms-full.ts'
import { pageMeta, siteGraph } from '../src/seo/meta.ts'

describe('routes', () => {
  test('trailing slash resolves to the same route', () => {
    expect(resolveRoute('/values/')).toBe('/values')
    expect(resolveRoute('/')).toBe('/')
  })

  test('unknown and removed paths resolve to null', () => {
    expect(resolveRoute('/nope')).toBeNull()
    expect(resolveRoute('/roadmap')).toBeNull()
  })

  test('splitHref separates the hash', () => {
    expect(splitHref('/#products')).toEqual({
      pathname: '/',
      hash: '#products',
    })
    expect(splitHref('/tech')).toEqual({ pathname: '/tech', hash: '' })
  })
})

describe('meta', () => {
  for (const lang of ['en', 'es'] as const) {
    test(`every route has its own title and canonical (${lang})`, () => {
      const titles = new Set<string>()
      for (const route of ROUTES) {
        const meta = pageMeta(route, lang)
        expect(meta.title.length).toBeGreaterThan(0)
        expect(meta.canonical).toStartWith('https://wefaber.net/')
        titles.add(meta.title)
      }
      expect(titles.size).toBe(ROUTES.length)
    })
  }

  test('canonical uses the served path: trailing slash on every route but the root', () => {
    expect(canonicalPath('/')).toBe('/')
    expect(canonicalPath('/values')).toBe('/values/')
    for (const route of ROUTES) {
      const url = pageMeta(route, 'en').canonical
      expect(url).toBe(`https://wefaber.net${canonicalPath(route)}`)
    }
  })

  test('nav only links to existing routes', () => {
    for (const lang of ['en', 'es'] as const) {
      for (const link of copy[lang].nav.links) {
        expect(resolveRoute(splitHref(link.href).pathname)).not.toBeNull()
      }
    }
  })
})

describe('structured data', () => {
  test('graph declares Organization, WebSite and Person', () => {
    for (const lang of ['en', 'es'] as const) {
      const graph = siteGraph(lang)
      expect(graph['@context']).toBe('https://schema.org')
      const nodes = graph['@graph']
      const byType = (type: string) =>
        nodes.find((node) => node['@type'] === type)
      const website = byType('WebSite')
      const person = byType('Person')
      expect(byType('Organization')).toBeDefined()
      expect(website?.url).toBe(`${site.url}/`)
      expect(website?.publisher).toBeDefined()
      expect(person?.name).toBe('Facundo Presa')
      const sameAs = person?.sameAs
      expect(Array.isArray(sameAs)).toBe(true)
      expect(Array.isArray(sameAs) ? sameAs.length : 0).toBeGreaterThan(0)
    }
  })

  test('llms-full.txt is a complete reference on the canonical origin', () => {
    const text = buildLlmsFull()
    expect(text.startsWith('# ')).toBe(true)
    expect(text.length).toBeGreaterThanOrEqual(2000)
    expect(
      text.split(/\r?\n/).filter((line) => line.startsWith('## ')).length,
    ).toBeGreaterThanOrEqual(2)
    expect(text).toContain(site.url)
  })
})

describe('products', () => {
  test('no proof of concept is listed as live or beta', () => {
    const shown = products.filter(
      (p) => p.status === 'live' || p.status === 'beta',
    )
    const names = shown.map((p) => p.name.toLowerCase())
    for (const poc of ['voicetalk', 'mybooks', 'searchit']) {
      expect(names).not.toContain(poc)
    }
  })

  test('every product has an https URL and both summaries', () => {
    for (const p of products) {
      expect(p.url).toStartWith('https://')
      expect(p.summary.en.length).toBeGreaterThan(0)
      expect(p.summary.es.length).toBeGreaterThan(0)
    }
  })
})
