// The 60-degree offset lattice the hive lives on: odd rows shifted half a pitch, nodes ordered in
// snake order so consecutive days are always neighbours and a streak becomes one strand.
import type { Graph } from './graph'
import { mulberry } from './rng'
import type { Cell, LabNode, Rect } from './types'
export type { Cell, LabNode, Rect }
/** Nodes on the offset lattice (odd rows shifted half a pitch right), in snake order, in any unit space. */
export interface Lattice {
  nodes: LabNode[]
  d: number // node diameter
  dataLinks: [number, number][] // consecutive active nodes: the real activity strands
  band: Rect // the area the shader draws (nodes plus one diameter of margin), same units as the nodes
  nb: number[][] // lattice neighbours
  center: number // the node nearest the centroid
  cache: { data?: Graph }
}

/** Neighbours on the offset lattice (odd rows shifted half a pitch right). */
export function neighbours(nodes: LabNode[]): number[][] {
  const idx = new Map(nodes.map((n, i) => [`${n.r},${n.c}`, i]))
  return nodes.map((n) => {
    const odd = n.r % 2 === 1
    const cand = [
      [n.r, n.c - 1],
      [n.r, n.c + 1],
      ...[n.r - 1, n.r + 1].flatMap((rr) =>
        odd
          ? [
              [rr, n.c],
              [rr, n.c + 1],
            ]
          : [
              [rr, n.c - 1],
              [rr, n.c],
            ],
      ),
    ]
    return cand
      .map(([r, c]) => idx.get(`${r},${c}`))
      .filter((x): x is number => x !== undefined)
  })
}
export function makeLattice(
  nodes: LabNode[],
  d: number,
  dataLinks: [number, number][],
  band: Rect,
): Lattice {
  const cx = nodes.reduce((s, n) => s + n.x, 0) / nodes.length
  const cy = nodes.reduce((s, n) => s + n.y, 0) / nodes.length
  const center = nodes.reduce(
    (best, n, i) =>
      Math.hypot(n.x - cx, n.y - cy) <
      Math.hypot(nodes[best]!.x - cx, nodes[best]!.y - cy)
        ? i
        : best,
    0,
  )
  return { nodes, d, dataLinks, band, nb: neighbours(nodes), center, cache: {} }
}

const ROW = Math.sqrt(3) / 2
export interface LatticeSpec {
  cols: number
  rows: number
  /** Where the visible nodes go, in output pixels. The pitch is the largest that fits; the grid is centered in it. */
  rect: Rect
  cellFill: Cell[] // cols × rows states, in snake order
}
/** A lattice with the lab's geometry (node d = 0.6 × pitch, rows offset half a pitch, snake order) fitted to `rect`. */
export function buildLattice({
  cols,
  rows,
  rect,
  cellFill,
}: LatticeSpec): Lattice {
  // Rows after the first are shifted half a pitch, which costs 0.5 pitch of width on the right;
  // a single row has no shift, so it is fitted exactly (and stays centered in its rect).
  const widthInPitches = rows > 1 ? cols + 0.1 : cols - 0.4
  const px = Math.min(
    rect.w / widthInPitches,
    rect.h / (0.6 + (rows - 1) * ROW),
  )
  const d = 0.6 * px
  const w = widthInPitches * px
  const h = d + (rows - 1) * px * ROW
  const x0 = rect.x + (rect.w - w) / 2
  const y0 = rect.y + (rect.h - h) / 2
  const nodes: LabNode[] = Array.from({ length: cols * rows }, (_, i) => {
    const c = Math.floor(i / rows)
    const k = i % rows
    const r = c % 2 === 0 ? k : rows - 1 - k
    return {
      x: x0 + d / 2 + c * px + (r % 2 ? px / 2 : 0),
      y: y0 + d / 2 + r * px * ROW,
      r,
      c,
      cell: cellFill[i] ?? 'R',
    }
  })
  const dataLinks: [number, number][] = []
  for (let i = 0; i < nodes.length - 1; i++)
    if (nodes[i]!.cell !== 'R' && nodes[i + 1]!.cell !== 'R')
      dataLinks.push([i, i + 1])
  // Integer band so one lattice unit is exactly one output pixel.
  const bx = Math.floor(x0 - d)
  const by = Math.floor(y0 - d)
  const band = {
    x: bx,
    y: by,
    w: Math.ceil(x0 + w + d - bx),
    h: Math.ceil(y0 + h + d - by),
  }
  return makeLattice(nodes, d, dataLinks, band)
}

/** Random cell states with the real proportions of F / T / R, reproducible per seed. Proportions come from the caller so this module stays data-free. */
export function randomCells(
  n: number,
  seed: number,
  pFilled: number,
  pAgent: number,
): Cell[] {
  const rand = mulberry(seed * 7919 + n)
  return Array.from({ length: n }, () => {
    const v = rand()
    return v < pFilled ? 'F' : v < pFilled + pAgent ? 'T' : 'R'
  })
}

/** Runs of active days in snake order: each one is a strand of linked nodes. */
export function strands(L: Lattice): number[][] {
  const out: number[][] = []
  let cur: number[] = []
  L.nodes.forEach((n, i) => {
    if (n.cell === 'R') {
      if (cur.length) out.push(cur)
      cur = []
    } else cur.push(i)
  })
  if (cur.length) out.push(cur)
  return out
}
