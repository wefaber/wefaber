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

  test('both palettes and both home themes are complete', () => {
    for (const [themes, names] of [
      [
        tokens.palette,
        ['bg', 'surface', 'ink', 'muted', 'accent', 'accent-ink', 'action'],
      ],
      [tokens.home, ['bg', 'text', 'muted', 'node', 'on-node']],
    ] as const)
      for (const theme of [themes.light, themes.dark])
        for (const name of names) expect(theme[name]).toMatch(/^#[0-9a-f]{6}$/)
  })

  test('type, radii and motion are found', () => {
    for (const name of ['t-h1', 't-body', 't-label', 'r-sm', 'r-btn', 'ease'])
      expect(tokens.kit[name]).toBeTruthy()
    for (const name of ['m-press', 'm-in', 'm-image'])
      expect(tokens.motion[name]).toEndWith('ms')
  })
})
