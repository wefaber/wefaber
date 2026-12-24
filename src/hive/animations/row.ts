// Row: the divider animation for a single-row lattice. The middle node lights first and the
// signal travels left and right at the same time and speed (arrival is |column - middle|), so
// the build and every wave are mirror images. Links form the straight row.
import type { Lattice } from '../lattice'
import { ease, gauss } from '../rng'
import { flashBlobs, tip, type Anim } from './shared'

export function rowAnim(L: Lattice): Anim {
  const N = L.nodes.length
  const D = L.d
  const POP = 0.35
  const GROW = 0.24
  const STEP = 0.14 // seconds per column away from the middle
  const GAP = 1.6 // between waves
  const WAVES = 3
  const mid = (N - 1) / 2 // even counts have two middle nodes: both light at once
  const dist = (i: number) => Math.abs(i - mid)
  const delay = new Float32Array(N)
  for (let i = 0; i < N; i++) delay[i] = 0.2 + dist(i) * STEP
  // Each link runs from the end nearer the middle outward, so growth follows the signal.
  const lk = Array.from({ length: Math.max(0, N - 1) }, (_, i) => {
    const near = dist(i) <= dist(i + 1) ? i : i + 1
    const far = near === i ? i + 1 : i
    return { a: near, b: far, near: dist(near), t0: delay[near]! }
  })
  const maxDist = Math.max(0, ...Array.from({ length: N }, (_, i) => dist(i)))
  const built = Math.max(...Array.from(delay, (d) => d + POP), 0.2)
  const w0 = built + 0.25
  const fadeAt = w0 + (WAVES - 1) * GAP + maxDist * STEP + 0.4 + 1
  return {
    length: () => fadeAt + 0.7,
    still: () => fadeAt - 0.01,
    reset() {
      /* deterministic: nothing is random in a single row */
    },
    frame(t, P) {
      const out = 1 - ease((t - fadeAt) / 0.6)
      const waving = t > w0 - 0.8
      const scale = new Float32Array(N)
      const flash = new Float32Array(N)
      for (let i = 0; i < N; i++) {
        let hit = 0
        if (waving)
          for (let k = 0; k < WAVES; k++)
            hit = Math.max(
              hit,
              gauss(t - (w0 + k * GAP + dist(i) * STEP), 0.14),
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
              gauss(t - (w0 + k * GAP + (l.near + 0.5) * STEP), 0.16),
            )
        const link = {
          a: l.a,
          b: l.b,
          p: ease((t - l.t0) / GROW),
          w: P.neck * D * (1 + 1.1 * swell) * out,
        }
        tip(L, link, P, blobs)
        // A signal blob rides each outward link; the two links at the middle have no direction.
        if (waving && link.p >= 1 && dist(l.a) !== dist(l.b)) {
          const A = L.nodes[l.a]!
          const B = L.nodes[l.b]!
          for (let k = 0; k < WAVES; k++) {
            const tau = (t - (w0 + k * GAP + l.near * STEP)) / STEP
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
