// Hive brand geometry, ported from the Hive lab (herramientas/hive, v0.3.0): the orb
// monogram shown in the nav and footer, and the real 80-day activity data the home
// strips (hero band and dividers) draw from. Pure string/data functions, no DOM.
import activityJson from './activity.json' with { type: 'json' }
import type { Cell } from './types'

/** Brand tokens mirrored from the site's @theme (hex values, lowercase as authored there). */
export const TOKEN = {
  cream: '#fffadc',
  lime: '#b6f500',
  'lime-600': '#a4dd00',
  'lime-800': '#5b7a00',
  bosque: '#123214',
  ink: '#0d0f06',
  'ink-700': '#2b2f1d',
  'ink-500': '#5b6047',
  'ink-400': '#6f745a',
} as const

export const VARIANTS = [
  {
    id: 'primary',
    name: 'Primaria',
    ground: TOKEN['lime-600'],
    mark: TOKEN.bosque,
  },
  {
    id: 'inverted',
    name: 'Invertida',
    ground: TOKEN.bosque,
    mark: TOKEN['lime-600'],
  },
  { id: 'light', name: 'Clara', ground: TOKEN.cream, mark: TOKEN.bosque },
] as const
export type Variant = (typeof VARIANTS)[number]
export type VariantId = Variant['id']
export type Grid = Cell[][] // rows x cols

export type NodeShape = 'circle' | 'hex' | 'rhex'
export interface HiveNode {
  x: number
  y: number
  d: number
  cell: Cell
  r?: number
  c?: number
}
export interface Hive {
  nodes: HiveNode[]
  links: [number, number][]
  neck: number
}

export const COS30 = Math.cos(Math.PI / 6)
export const RHEX_ROUND = 0.3 // corner radius as a share of the apothem; same definition as the shader
export const f = (n: number) => Number(n.toFixed(2)).toString()
export const hexPts = (cx: number, cy: number, r: number) =>
  Array.from({ length: 6 }, (_, k) => {
    const a = (Math.PI / 3) * k - Math.PI / 2
    return `${f(cx + r * Math.cos(a))},${f(cy + r * Math.sin(a))}`
  }).join(' ')
/** Pointy-top hexagon of apothem `ap` with corner radius `rc`: a hex of apothem ap − rc, offset by rc. */
export function rhexD(cx: number, cy: number, ap: number, rc: number): string {
  const ci = (ap - rc) / COS30
  const pt = (k: number, da: number) => {
    const t = (Math.PI / 3) * k - Math.PI / 2
    const a = t + (da * Math.PI) / 180
    return `${f(cx + ci * Math.cos(t) + rc * Math.cos(a))},${f(cy + ci * Math.sin(t) + rc * Math.sin(a))}`
  }
  return (
    Array.from(
      { length: 6 },
      (_, k) =>
        `${k ? 'L' : 'M'}${pt(k, -30)}A${f(rc)},${f(rc)} 0 0 1 ${pt(k, 30)}`,
    ).join('') + 'Z'
  )
}

const solid = (
  s: NodeShape,
  x: number,
  y: number,
  r: number,
  c: string,
  round: number = RHEX_ROUND,
) =>
  s === 'circle'
    ? `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${c}"/>`
    : s === 'hex'
      ? `<polygon points="${hexPts(x, y, r)}" fill="${c}"/>`
      : `<path d="${rhexD(x, y, r * COS30, round * r * COS30)}" fill="${c}"/>`

const ring = (
  s: NodeShape,
  x: number,
  y: number,
  rOuter: number,
  sw: number,
  c: string,
  round: number = RHEX_ROUND,
) =>
  s === 'circle'
    ? `<circle cx="${f(x)}" cy="${f(y)}" r="${f(rOuter - sw / 2)}" fill="none" stroke="${c}" stroke-width="${f(sw)}"/>`
    : s === 'hex'
      ? `<polygon points="${hexPts(x, y, rOuter - sw / 2 / COS30)}" fill="none" stroke="${c}" stroke-width="${f(sw)}" stroke-linejoin="round"/>`
      : `<path d="${rhexD(x, y, rOuter * COS30 - sw / 2, Math.max(0, round * rOuter * COS30 - sw / 2))}" fill="none" stroke="${c}" stroke-width="${f(sw)}"/>`

/** Live looks for static tiles, mirroring the shader uniforms: `fusion` is the smin share. */
export interface HiveElsOptions {
  fusion?: number
  round?: number
}

export let uid = 0

export function hiveEls(
  h: Hive,
  s: NodeShape,
  mark: string,
  ground: string,
  fuse: boolean,
  opts: HiveElsOptions = {},
): string {
  const id = `goo${uid++}`
  const dMin = Math.min(...h.nodes.map((n) => n.d))
  const std = 0.1 * dMin * ((opts.fusion ?? 0.12) / 0.12)
  const round = opts.round ?? RHEX_ROUND
  // Alpha threshold 12/24 = 0.5: the blurred goo edge lands on the crisp body's edge, never
  // outside it, so a hex corner (where the blur drops below 0.5) stays crisp on top instead of
  // being swallowed by a rounded goo halo behind it.
  const filter = `<defs><filter id="${id}" x="-20%" y="-40%" width="140%" height="180%" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="${f(std)}"/><feColorMatrix values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 24 -12"/></filter></defs>`
  const links = h.links
    .map(
      ([a, b]) =>
        `<line x1="${f(h.nodes[a]!.x)}" y1="${f(h.nodes[a]!.y)}" x2="${f(h.nodes[b]!.x)}" y2="${f(h.nodes[b]!.y)}" stroke="${mark}" stroke-width="${f(h.neck)}" stroke-linecap="round"/>`,
    )
    .join('')
  const bodies = h.nodes
    .filter((n) => n.cell !== 'R')
    .map((n) => solid(s, n.x, n.y, n.d / 2, mark, round))
    .join('')
  // The goo only makes the fillets; crisp bodies go on top so a hex stays a hex.
  const top = h.nodes
    .map((n) =>
      n.cell === 'F'
        ? solid(s, n.x, n.y, n.d / 2, mark, round)
        : n.cell === 'T'
          ? solid(s, n.x, n.y, n.d / 2, mark, round) +
            solid(s, n.x, n.y, n.d / 2 - 0.16 * n.d, ground, round) +
            solid(s, n.x, n.y, 0.22 * n.d, mark, round)
          : n.cell === 'R'
            ? ring(s, n.x, n.y, n.d / 2, 0.125 * n.d, mark, round)
            : '',
    )
    .join('')
  return `${fuse ? filter : ''}<g${fuse ? ` filter="url(#${id})"` : ''}>${links}${bodies}</g>${top}`
}

export interface GridLayout {
  x0: number // left edge of the first cell
  y0: number // top edge of the first row
  d: number // cell diameter
  px: number // column pitch inside a block
  py: number // row pitch
  blockCols: number // columns per block (4 in the mark)
  blockExtra: number // extra space between blocks
}

// 80 days in snake order (down one column, up the next), so consecutive days are always lattice
// neighbours and a streak of work days becomes one continuous strand.
export const HIVE_PX = 2723 / (19.5 + 0.6)
export const HIVE: GridLayout = {
  x0: 591,
  y0: 0,
  d: 0.6 * HIVE_PX,
  px: HIVE_PX,
  py: (HIVE_PX * Math.sqrt(3)) / 2,
  blockCols: 99,
  blockExtra: 0,
}
HIVE.y0 = 2257 - (HIVE.d + 3 * HIVE.py) / 2 // centered on the band the old grid used

// --- Real activity: the last 80 days, one cell per day ---
interface Activity {
  fetched: string
  calendar: { date: string; contributionCount: number }[]
  prs: { occurredAt: string; pullRequest: { mergedAt: string | null } }[]
}
const act = activityJson as unknown as Activity
export const activityDays = act.calendar.slice(-80) // 80 cells = 20 columns × 4 rows, one cell per day
export const localDay = (iso: string) =>
  new Date(new Date(iso).getTime() - 3 * 3_600_000).toISOString().slice(0, 10)
export const mergedDays = new Set(
  act.prs.flatMap((p) =>
    p.pullRequest.mergedAt ? [localDay(p.pullRequest.mergedAt)] : [],
  ),
)

export function hiveFromDays(L: GridLayout): Hive {
  const nodes: HiveNode[] = activityDays.map((day, i) => {
    const c = Math.floor(i / 4)
    const k = i % 4
    const r = c % 2 === 0 ? k : 3 - k
    const cell: Cell = mergedDays.has(day.date)
      ? 'F'
      : day.contributionCount > 0
        ? 'T'
        : 'R'
    return {
      x: L.x0 + L.d / 2 + c * L.px + (r % 2 ? L.px / 2 : 0),
      y: L.y0 + L.d / 2 + r * L.py,
      d: L.d,
      cell,
      r,
      c,
    }
  })
  const links: [number, number][] = []
  for (let i = 0; i < nodes.length - 1; i++)
    if (nodes[i]!.cell !== 'R' && nodes[i + 1]!.cell !== 'R')
      links.push([i, i + 1])
  return { nodes, links, neck: 0.3 * L.d }
}

export const HIVE_DAYS = hiveFromDays(HIVE)

/** Monogram hive: one agent node in the center, satellites at 60° (100 viewBox). */
export function hiveMonogram(sats: number, startDeg: number): Hive {
  const nodes: HiveNode[] = [{ x: 50, y: 50, d: 34, cell: 'T' }]
  for (let k = 0; k < sats; k++) {
    const a = ((startDeg + (360 / sats) * k) * Math.PI) / 180
    nodes.push({
      x: 50 + 33 * Math.cos(a),
      y: 50 + 33 * Math.sin(a),
      d: 17,
      cell: 'F',
    })
  }
  return {
    nodes,
    links: nodes.slice(1).map((_, i) => [0, i + 1] as [number, number]),
    neck: 7,
  }
}

export const HIVE_MONOS: {
  id: string
  name: string
  note: string
  hive: Hive
  shape: NodeShape
}[] = [
  {
    id: 'hive6-hex',
    name: 'Hive 6 · hexágono',
    note: 'Un nodo de agente y seis satélites a 60°: una celda de colmena que también es una red.',
    hive: hiveMonogram(6, -90),
    shape: 'hex',
  },
  {
    id: 'hive6-rhex',
    name: 'Hive 6 · hexágono redondeado',
    note: 'La celda de colmena con las esquinas de la casa: todo redondeado.',
    hive: hiveMonogram(6, -90),
    shape: 'rhex',
  },
  {
    id: 'hive6-circle',
    name: 'Hive 6 · círculo',
    note: 'La misma red con orbes.',
    hive: hiveMonogram(6, -90),
    shape: 'circle',
  },
  {
    id: 'hive3-hex',
    name: 'Hive 3 · hexágono',
    note: 'Tres ramas a 120°: más aire, mejor a 16 px.',
    hive: hiveMonogram(3, -90),
    shape: 'hex',
  },
]

export const hiveMonoSvg = (h: Hive, s: NodeShape, v: Variant) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100" role="img" aria-label="WeFaber"><rect width="100" height="100" fill="${v.ground}"/>${hiveEls(h, s, v.mark, v.ground, true)}</svg>`
