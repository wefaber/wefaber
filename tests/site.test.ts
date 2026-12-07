import { describe, expect, test } from 'bun:test'
import { copy } from '../src/content/copy.ts'
import { products } from '../src/content/products.ts'
import {
  ROUTES,
  canonicalPath,
  resolveRoute,
  splitHref,
} from '../src/router/routes.ts'
import { pageMeta } from '../src/seo/meta.ts'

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
