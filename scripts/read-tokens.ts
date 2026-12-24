/**
 * Reads the tokens /design prints straight from the CSS that applies them.
 * vite.config.ts serves the result as `virtual:tokens`, so no value is copied.
 */
import { readFileSync } from 'node:fs'
import type { Tokens } from '../src/config/token-types.ts'

const read = (path: string) =>
  readFileSync(new URL(`../${path}`, import.meta.url), 'utf8')

/** `<prefix>name: value;` declarations of the first block opened by `selector`. */
function declarations(css: string, selector: string, prefix = '--') {
  const at = css.indexOf(selector)
  if (at < 0) throw new Error(`tokens: no "${selector}" block`)
  const body = css.slice(at).split('}')[0]!
  return Object.fromEntries(
    [...body.matchAll(/(--[\w-]+):\s*([^;]+);/g)]
      .filter((m) => m[1]!.startsWith(prefix))
      .map((m) => [m[1]!.slice(prefix.length), m[2]!.trim()]),
  )
}

const PANELS = ['jobit', 'learnit', 'mychecklist', 'ether']

const only = (
  tokens: Record<string, string>,
  keep: (name: string, value: string) => boolean,
) =>
  Object.fromEntries(
    Object.entries(tokens).filter(([name, value]) => keep(name, value)),
  )

const isColour = (_: string, value: string) => value.startsWith('#')

export function readTokens(): Tokens {
  const home = read('src/components/home/home.css')
  const light = declarations(home, '.mh {')
  return {
    home: {
      light: only(light, isColour),
      dark: only(declarations(home, ".mh[data-theme='dark'] {"), isColour),
    },
    panels: Object.fromEntries(
      PANELS.map((slug) => [slug, declarations(home, `.mh-slide--${slug} {`)]),
    ),
    ui: {
      ...declarations(home, '.mh {', '--mh-'),
      snap: light.snap!,
    },
  }
}
