// Animation contract shared by the three brand animations: a frame is a pure function of time
// once reset() has run with a seeded generator, which is what makes offline rendering possible.
import type { Lattice } from '../lattice'
import type { LinkMode } from '../types'
export interface Link {
  a: number
  b: number
  p: number
  w: number
} // p = grown share 0..1, w = width
export interface Frame {
  scale: Float32Array
  links: Link[]
  blobs: number[]
} // blobs: x, y, r triplets
export interface Params {
  k: number
  neck: number
  round: number
} // shares of the node diameter
/** `frame(t)` is a pure function of t once `reset` has run with a seeded `rand`. */
export interface Anim {
  length(): number
  reset(rand: () => number, links: LinkMode): void
  frame(t: number, P: Params): Frame
  still(): number
}

/** Signal blobs where a node lights up: the core for an agent node, more of the body for a core. */
export function flashBlobs(L: Lattice, flash: Float32Array, blobs: number[]) {
  for (let i = 0; i < L.nodes.length; i++) {
    if (flash[i]! < 0.02) continue
    const n = L.nodes[i]!
    blobs.push(n.x, n.y, (n.cell === 'F' ? 0.3 : 0.22) * L.d * flash[i]!)
  }
}
export const tip = (L: Lattice, l: Link, P: Params, blobs: number[]) => {
  if (l.p <= 0 || l.p >= 1) return
  const A = L.nodes[l.a]!
  const B = L.nodes[l.b]!
  blobs.push(
    A.x + (B.x - A.x) * l.p,
    A.y + (B.y - A.y) * l.p,
    0.75 * P.neck * L.d,
  )
}
