// 3 - Fungus: one central node grows into its neighbours at random, newest tips first, like hyphae.
import type { Lattice } from '../lattice'
import { ease } from '../rng'
import { flashBlobs, tip, type Anim } from './shared'
/** 3 · Fungus: one node in the center grows into its neighbours at random, tips first, like hyphae. */
export function fungusAnim(
  L: Lattice,
): Anim & { growEnd(): number; popTimes(): Float32Array } {
  const N = L.nodes.length
  const D = L.d
  const STEP = 0.075
  const GROW = 0.26
  const pop = new Float32Array(N)
  let edges: { a: number; b: number; t0: number }[] = []
  let fadeAt = 0
  return {
    length: () => fadeAt + 0.7,
    /** When the last node has finished growing in (the intro retimes the growth up to here). */
    growEnd: () => fadeAt - 2.2,
    /** Inner-clock time each node starts growing in (`scale` rises from 0 here over 0.3). */
    popTimes: () => pop,
    still: () => fadeAt - 0.01,
    reset(rand) {
      const visited = new Set([L.center])
      const order = [L.center]
      edges = []
      pop.fill(1e9)
      pop[L.center] = 0.15
      let t = 0.45
      while (visited.size < N) {
        const open = order.filter((i) => L.nb[i]!.some((j) => !visited.has(j)))
        if (!open.length) break
        const tips = open.slice(-4)
        const pool = rand() < 0.78 ? tips : open
        const a = pool[Math.floor(rand() * pool.length)]!
        const cands = L.nb[a]!.filter((j) => !visited.has(j))
        const b = cands[Math.floor(rand() * cands.length)]!
        visited.add(b)
        order.push(b)
        edges.push({ a, b, t0: t })
        pop[b] = t + GROW
        t += STEP * (0.6 + rand() * 0.8)
      }
      fadeAt = t + GROW + 2.2
    },
    frame(t, P) {
      const out = 1 - ease((t - fadeAt) / 0.6)
      const scale = new Float32Array(N)
      const flash = new Float32Array(N)
      for (let i = 0; i < N; i++) {
        scale[i] = ease((t - pop[i]!) / 0.3) * out
        if (t > pop[i]!) flash[i] = Math.max(0, 1 - (t - pop[i]!) / 0.7) * out
      }
      const blobs: number[] = []
      const links = edges.map((e) => {
        const link = {
          a: e.a,
          b: e.b,
          p: ease((t - e.t0) / GROW),
          w: P.neck * D * out,
        }
        tip(L, link, P, blobs)
        return link
      })
      flashBlobs(L, flash, blobs)
      return { scale, links, blobs }
    },
  }
}
