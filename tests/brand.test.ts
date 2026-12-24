import { describe, expect, test } from 'bun:test'
import { readTokens } from '../scripts/read-tokens.ts'
import { contrastRatio } from '../src/config/contrast.ts'

describe('contrast', () => {
  test('matches the WCAG reference values', () => {
    expect(contrastRatio('#000000', '#ffffff')).toBeCloseTo(21, 2)
    expect(contrastRatio('#777777', '#ffffff')).toBeCloseTo(4.48, 2)
  })
})

describe('tokens /design reads from the CSS', () => {
  const tokens = readTokens()

  test('both themes and every product panel are complete', () => {
    for (const theme of [tokens.home.light, tokens.home.dark])
      for (const name of ['bg', 'text', 'muted', 'node', 'on-node'])
        expect(theme[name]).toMatch(/^#[0-9a-f]{6}$/)
    for (const panel of Object.values(tokens.panels))
      for (const name of ['base', 'fg'])
        expect(panel[name]).toMatch(/^#[0-9a-f]{6}$/)
  })

  test('type, radii and motion are found', () => {
    for (const name of ['t-title', 't-small', 'r-card', 'r-pill', 'snap'])
      expect(tokens.ui[name]).toBeTruthy()
    for (const name of ['m-weight', 'm-appear', 'm-menu', 'm-travel'])
      expect(tokens.ui[name]).toEndWith('s')
  })
})
