// 2 - Fill: every node lights up in the signal color, then the links connect behind a signal tip.
import { randomGraph } from '../graph'
import { strands, type Lattice } from '../lattice'
import { ease } from '../rng'
import { flashBlobs, tip, type Anim } from './shared'
/** 2 · Fill: the grid starts empty, every node lights up in the signal color, then the links connect. */
export function fillAnim(L: Lattice): Anim {
  const N = L.nodes.length
  const D = L.d
  const POP = 0.45
  const GROW = 0.24
  const delay = new Float32Array(N)
  let lk: { a: number; b: number; t0: number }[] = []
  let fadeAt = 0
  return {
    length: () => fadeAt + 0.7,
    still: () => fadeAt - 0.01,
    reset(rand, mode) {
      for (let i = 0; i < N; i++) delay[i] = 0.2 + rand() * 1.8
      lk = []
      if (mode === 'data') {
        for (const s of strands(L)) {
          let t = 2.5 + rand() * 0.6
          for (let k = 0; k < s.length - 1; k++) {
            lk.push({ a: s[k]!, b: s[k + 1]!, t0: t })
            t += GROW * 0.85
          }
        }
      } else {
        // New random graph every loop, connected outward from the center by depth.
        const base = 2.4 + rand() * 0.3
        for (const e of randomGraph(L, rand).edges)
          lk.push({ a: e.a, b: e.b, t0: base + e.depth * GROW * 0.5 })
      }
      fadeAt = Math.max(2.5, ...lk.map((l) => l.t0 + GROW)) + 2
    },
    frame(t, P) {
      const out = 1 - ease((t - fadeAt) / 0.6)
      const scale = new Float32Array(N)
      const flash = new Float32Array(N)
      for (let i = 0; i < N; i++) {
        scale[i] = ease((t - delay[i]!) / POP) * out
        if (t > delay[i]!)
          flash[i] = Math.max(0, 1 - (t - delay[i]!) / 0.8) * out
      }
      const blobs: number[] = []
      const links = lk.map((l) => {
        const link = {
          a: l.a,
          b: l.b,
          p: ease((t - l.t0) / GROW),
          w: P.neck * D * out,
        }
        const after = t - l.t0 - GROW
        if (after > 0)
          flash[l.b] = Math.max(flash[l.b]!, Math.max(0, 1 - after / 0.5) * out)
        tip(L, link, P, blobs)
        return link
      })
      flashBlobs(L, flash, blobs)
      return { scale, links, blobs }
    },
  }
}
