// Render palettes and the real 80-day lattice, ported from the Hive lab's formats.ts
// (only the parts the site uses: colors + LAB; export formats stay in the lab).
import { makeLattice } from './lattice'
import { HIVE, HIVE_DAYS, TOKEN } from './svg'
import type { Colors, Rect } from './types'

/** Variant colors for rendering: ground, mark and the signal color each state lights up with. */
export const COLORS: Record<string, Colors> = {
  primary: {
    ground: TOKEN['lime-600'],
    mark: TOKEN.bosque,
    signal: TOKEN.cream,
  },
  inverted: {
    ground: TOKEN.bosque,
    mark: TOKEN['lime-600'],
    signal: TOKEN.lime,
  },
  light: { ground: TOKEN.cream, mark: TOKEN.bosque, signal: TOKEN.lime },
}

/** The band that contains the 20x4 real days, in lab units of the 3840 master. */
const LAB_BAND: Rect = {
  x: HIVE.x0 - HIVE.d,
  y: HIVE.y0 - HIVE.d,
  w: 2723 + 2 * HIVE.d,
  h: HIVE.d + 3 * HIVE.py + 2 * HIVE.d,
}

/** The lab lattice: the real 80 days on 20x4, in lab units of the 3840 master. */
export const LAB = makeLattice(
  HIVE_DAYS.nodes.map((n) => ({
    x: n.x,
    y: n.y,
    r: n.r ?? 0,
    c: n.c ?? 0,
    cell: n.cell,
  })),
  HIVE.d,
  HIVE_DAYS.links,
  LAB_BAND,
)
