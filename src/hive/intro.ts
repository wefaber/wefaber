// Page-load intro for the site mockup, as pure data: one filled hero orb starts covering the
// whole viewport and shrinks to its size at the center, the network grows behind it with each
// orb falling in oversized and settling, then the whole thing dissolves from the center outward.
// `frameAt(T)` returns the signal frame plus how far the ink cover's hole has opened (0..1), so
// the UI only has to draw it and cut a radial mask.
import { fungusAnim } from './animations/fungus'
import type { Frame } from './animations/shared'
import { LAB } from './formats'
import { buildLattice, randomCells, type Lattice } from './lattice'
import { DEFAULT_PARAMS } from './renderer'
import { ease, mulberry } from './rng'
import { TOKEN } from './svg'
import type { Colors } from './types'

/** lime nodes on the ink cover; the pop and growth flashes use cream. */
export const INTRO_COLORS: Colors = {
  ground: TOKEN.ink,
  mark: TOKEN.lime,
  signal: TOKEN.cream,
}

export const INTRO_TIMING = {
  /** The hero orb is already covering the whole viewport at this time (t = 0). */
  popAt: 0,
  /** The hero orb has shrunk to its normal size; the network spreads from it from here. */
  growthStart: 0.65,
  /** The network has spread over the whole lattice by here (~1.65 s of spreading). */
  spreadEnd: 2.3,
  /** The dissolve (nodes shrinking + ink hole opening) starts here and takes `dissolve` s. */
  dissolveAt: 2.3,
  dissolve: 0.7,
} as const
/** Total intro length: 3 s (the overlay plays it at most once per 24 h, see EnWebFaber). */
export const INTRO_DURATION = INTRO_TIMING.dissolveAt + INTRO_TIMING.dissolve

/** Falling orbs: after the hero orb, each other node falls in when its delayed turn comes —
 *  oversized by this share — and settles over this many real seconds to a smaller final size
 *  (INTRO_OTHER_SCALE of the hero orb), so the trailing points stay small dots. */
export const INTRO_FALL_SECONDS = 0.4
export const INTRO_FALL_OVERSHOOT = 0.5
export const INTRO_OTHER_SCALE = 0.55

const ROW = Math.sqrt(3) / 2
const MAX_INTRO_NODES = 128 // the shader's node limit

/** A lattice that covers a w×h viewport (one node pitch of overshoot on every side), in px. */
export function introLattice(w: number, h: number): Lattice {
  const target = 90
  const pitch = Math.sqrt((w * h) / (ROW * target))
  let cols = Math.ceil(w / pitch) + 2
  let rows = Math.ceil(h / (ROW * pitch)) + 2
  while (cols * rows > MAX_INTRO_NODES) {
    if (cols / rows > w / h) cols--
    else rows--
  }
  const share = (c: string) =>
    LAB.nodes.filter((n) => n.cell === c).length / LAB.nodes.length
  const lattice = buildLattice({
    cols,
    rows,
    rect: { x: -pitch, y: -pitch, w: w + 2 * pitch, h: h + 2 * pitch },
    cellFill: randomCells(cols * rows, 3, share('F'), share('T')),
  })
  // The centre node is the hero orb that starts covering the viewport: always a filled orb.
  lattice.nodes[lattice.center]!.cell = 'F'
  return lattice
}

export interface IntroPlan {
  duration: number
  lattice: Lattice
  /** `hole` is the share of the ink cover that has been cut open, eased 0..1. */
  frameAt(T: number): { frame: Frame; hole: number }
}

const easeInOut = (x: number) =>
  x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2

export function planIntro(lattice: Lattice, seed = 3): IntroPlan {
  const anim = fungusAnim(lattice)
  anim.reset(mulberry(seed), 'random')
  const growEnd = anim.growEnd()
  const { popAt, growthStart, spreadEnd, dissolveAt, dissolve } = INTRO_TIMING
  // Fungus clock: the first node pops over inner 0.15–0.45 and the growth runs 0.45–growEnd.
  // The pop is stretched over popAt–growthStart so the lone node is seen; the (slow) growth,
  // a node every ~75 ms, is squeezed into growthStart–spreadEnd.
  const POP_END = 0.45
  const speed = (growEnd - POP_END) / (spreadEnd - growthStart)
  // Real-clock birth time of each node: invert the inner-clock mapping above for its pop time,
  // so the falling settle can run on real time even though births are squeezed.
  const births = anim
    .popTimes()
    .map((popInner) =>
      popInner <= POP_END
        ? popAt + ((popInner - 0.15) / (POP_END - 0.15)) * (growthStart - popAt)
        : growthStart + (popInner - POP_END) / speed,
    )
  const c = lattice.nodes[lattice.center]!
  const distance = (x: number, y: number) => Math.hypot(x - c.x, y - c.y)
  const maxD = Math.max(1, ...lattice.nodes.map((n) => distance(n.x, n.y)))
  // Hero-orb scale that covers the whole band: the shader radius is 0.5 × d × scale, so a
  // disc reaching the farthest band corner from the centre needs this scale.
  const { x: bx, y: by, w: bw, h: bh } = lattice.band
  const coverScale =
    (2 *
      Math.max(
        distance(bx, by),
        distance(bx + bw, by),
        distance(bx, by + bh),
        distance(bx + bw, by + bh),
      )) /
    lattice.d
  // Nodes nearer the center start shrinking first; each one takes 45 % of the dissolve.
  const shrink = (tau: number, d: number) =>
    1 - ease((tau - 0.55 * (d / maxD)) / 0.45)
  return {
    duration: INTRO_DURATION,
    lattice,
    frameAt(T) {
      // Before the pop the inner clock stays at 0, where every node has scale 0.
      const inner =
        T < popAt
          ? 0
          : T < growthStart
            ? 0.15 + ((T - popAt) / (growthStart - popAt)) * (POP_END - 0.15)
            : Math.min(POP_END + (T - growthStart) * speed, growEnd + 1)
      const frame = anim.frame(inner, DEFAULT_PARAMS)
      // Falling orbs behind the hero: every other node settles at INTRO_OTHER_SCALE of the
      // hero size, and just after its birth it is spanned up by the overshoot, shrinking to
      // that smaller size over INTRO_FALL_SECONDS. At age 0 the fungus scale is still 0, so
      // the orb appears, peaks oversized as it grows in, then shrinks into its final size.
      for (let i = 0; i < frame.scale.length; i++) {
        if (i === lattice.center || frame.scale[i]! <= 0) continue
        frame.scale[i]! *= INTRO_OTHER_SCALE
        const age = T - births[i]!
        if (age < 0 || age >= INTRO_FALL_SECONDS) continue
        const p = age / INTRO_FALL_SECONDS
        frame.scale[i]! *= 1 + INTRO_FALL_OVERSHOOT * (1 - p) * (1 - p)
      }
      // The hero orb: at t = popAt it covers the whole viewport and shrinks to its normal
      // size by growthStart, ahead of the delayed orbs that fall in behind it.
      if (T < growthStart) {
        const p = Math.min(1, Math.max(0, (T - popAt) / (growthStart - popAt)))
        frame.scale[lattice.center] = coverScale + (1 - coverScale) * ease(p)
      }
      const tau = Math.min(1, Math.max(0, (T - dissolveAt) / dissolve))
      if (tau > 0) {
        lattice.nodes.forEach((n, i) => {
          frame.scale[i]! *= shrink(tau, distance(n.x, n.y))
        })
        for (const l of frame.links) {
          const A = lattice.nodes[l.a]!
          const B = lattice.nodes[l.b]!
          l.w *= shrink(tau, distance((A.x + B.x) / 2, (A.y + B.y) / 2))
        }
        for (let b = 0; b < frame.blobs.length; b += 3)
          frame.blobs[b + 2]! *= shrink(
            tau,
            distance(frame.blobs[b]!, frame.blobs[b + 1]!),
          )
      }
      return { frame, hole: easeInOut(tau) }
    },
  }
}
