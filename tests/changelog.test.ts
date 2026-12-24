import { expect, test } from 'bun:test'
import pkg from '../package.json' with { type: 'json' }
import { releases } from '../src/content/changelog.ts'

test('the changelog starts at the current version and goes back in order', () => {
  const versions = releases.map((release) => release.version)
  expect(versions[0]).toBe(pkg.version)
  expect(new Set(versions).size).toBe(versions.length)
  expect(versions).toEqual(
    versions.toSorted((a, b) => b.localeCompare(a, 'en', { numeric: true })),
  )
})
