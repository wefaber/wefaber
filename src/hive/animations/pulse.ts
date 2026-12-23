// 1 - Pulse: nodes pop in by distance from the center, links grow, then three signal waves
// expand from the center as rings.
import { dataGraph, randomGraph, type Graph } from '../graph'
import type { Lattice } from '../lattice'
import { ease, gauss } from '../rng'
import { flashBlobs, tip, type Anim } from './shared'

/** Seconds a wave ring takes to cross the farthest node. */
export const PULSE_CROSS = 1.6

/**
 * 1 · Pulse: the center node pops in and the rest follow by true Euclidean distance, so the
 * front is a growing circle (in a wide banner the circle is cut by the top and bottom edges and
 * keeps going sideways). Links grow as soon as both ends exist, then three waves run out as
 * rings at constant speed: a node lights when the ring reaches it (arrival = start + distance /
 * speed, not the graph depth), the link under the ring swells, and a signal blob rides each
 * link outward, in the direction of increasing distance.
 */
export function pulseAnim(L: Lattice): Anim {
  const N = L.nodes.length
  const D = L.d
  const POP = 0.35
  const GROW = 0.24
  const GAP = 1.6 // between waves
  const WAVES = 3
  const c0 = L.nodes[L.center]!
  const dist = (x: number, y: number) => Math.hypot(x - c0.x, y - c0.y)
  const dn = L.nodes.map((n) => dist(n.x, n.y))
  const dmax = Math.max(...dn, 1)
  const speed = dmax / PULSE_CROSS // px per second, the same for every wave
  const delay = new Float32Array(N)
  dn.forEach(
    (d, i) => (delay[i] = i === L.center ? 0 : 0.25 + (d / dmax) * 1.8),
  )
  let graph: Graph = { edges: [], depth: new Int32Array(N) }
  // a is always the end nearer the center, so growth and the signal both run outward.
  let lk: {
    a: number
    b: number
    t0: number
    mid: number
    near: number
    span: number
  }[] = []
  let w0 = 0 // first wave
  let fadeAt = 0
  return {
    length: () => fadeAt + 0.7,
    still: () => fadeAt - 0.01,
    reset(rand, mode) {
      graph = mode === 'data' ? dataGraph(L) : randomGraph(L, rand)
      lk = graph.edges.map((e) => {
        const flip = dn[e.a]! > dn[e.b]!
        const a = flip ? e.b : e.a
        const b = flip ? e.a : e.b
        const A = L.nodes[a]!
        const B = L.nodes[b]!
        return {
          a,
          b,
          t0: Math.max(delay[a]!, delay[b]!),
          mid: dist((A.x + B.x) / 2, (A.y + B.y) / 2),
          near: dn[a]!,
          span: dn[b]! - dn[a]!,
        }
      })
      const built = Math.max(
        ...Array.from(delay, (d) => d + POP),
        ...lk.map((l) => l.t0 + GROW),
      )
      w0 = built + 0.25
      fadeAt = w0 + (WAVES - 1) * GAP + PULSE_CROSS + 0.4 + 1
    },
    frame(t, P) {
      const out = 1 - ease((t - fadeAt) / 0.6)
      const waving = t > w0 - 0.8
      const scale = new Float32Array(N)
      const flash = new Float32Array(N)
      for (let i = 0; i < N; i++) {
        let hit = 0
        if (waving && graph.depth[i]! >= 0)
          for (let k = 0; k < WAVES; k++)
            hit = Math.max(
              hit,
              gauss(t - (w0 + k * GAP + dn[i]! / speed), 0.14),
            )
        scale[i] = ease((t - delay[i]!) / POP) * out * (1 + 0.08 * hit)
        const pop = t > delay[i]! ? Math.max(0, 1 - (t - delay[i]!) / 0.6) : 0
        flash[i] = Math.max(pop, hit) * out
      }
      const blobs: number[] = []
      const links = lk.map((l) => {
        let swell = 0
        if (waving)
          for (let k = 0; k < WAVES; k++)
            swell = Math.max(
              swell,
              gauss(t - (w0 + k * GAP + l.mid / speed), 0.16),
            )
        const link = {
          a: l.a,
          b: l.b,
          p: ease((t - l.t0) / GROW),
          w: P.neck * D * (1 + 1.1 * swell) * out,
        }
        tip(L, link, P, blobs)
        // Links that run along the ring (almost no change in distance) have no direction.
        const travel = l.span / speed
        if (waving && link.p >= 1 && travel > 0.05) {
          const A = L.nodes[l.a]!
          const B = L.nodes[l.b]!
          for (let k = 0; k < WAVES; k++) {
            const tau = (t - (w0 + k * GAP + l.near / speed)) / travel
            if (tau > 0 && tau < 1)
              blobs.push(
                A.x + (B.x - A.x) * tau,
                A.y + (B.y - A.y) * tau,
                0.75 * P.neck * D * out,
              )
          }
        }
        return link
      })
      flashBlobs(L, flash, blobs)
      return { scale, links, blobs }
    },
  }
}
