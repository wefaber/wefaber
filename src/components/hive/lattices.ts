// Lattices for the "En wefaber.net" placements (Hive lab v0.3.0), built with the same seeds so
// the strips keep the shapes and rhythms approved in the lab. The hero band uses LAB (the real
// 80 days) directly from the engine on desktop; every other band is a random crop of the same
// cell mix, wide enough to read as a band on a monitor and tall enough to carry a section on a
// phone.
import {
  LAB,
  buildLattice,
  randomCells,
  type Cell,
  type Lattice,
} from '../../hive'

// Cell shares of the real days, so the random lattices keep the lab proportions.
const share = (cell: Cell) =>
  LAB.nodes.filter((n) => n.cell === cell).length / LAB.nodes.length
const F_SHARE = share('F')
const T_SHARE = share('T')

/** Section band, desktop and tablet: 20x4 nodes, about 4.8:1 (1280 wide, 264 tall at 1440). */
function bandLattice(seed: number): Lattice {
  return buildLattice({
    cols: 20,
    rows: 4,
    rect: { x: 0, y: 0, w: 1920, h: 800 },
    cellFill: randomCells(80, seed, F_SHARE, T_SHARE),
  })
}

/** Section band, phone: 6x6 nodes, about 1.2:1, so the band still carries a section on 390px. */
function phoneBandLattice(seed: number): Lattice {
  return buildLattice({
    cols: 6,
    rows: 7,
    rect: { x: 0, y: 0, w: 1920, h: 1900 },
    cellFill: randomCells(42, seed + 101, F_SHARE, T_SHARE),
  })
}

/** Hero band, phone: 10x9 nodes of the real proportions, about 1.3:1. */
export const LAB_PHONE: Lattice = buildLattice({
  cols: 10,
  rows: 9,
  rect: { x: 0, y: 0, w: 1920, h: 1600 },
  cellFill: randomCells(90, 7, F_SHARE, T_SHARE),
})

/** One desktop and one phone lattice per section band (module constants: stable across renders). */
export const BAND_MORE = bandLattice(12)
export const BAND_MORE_PHONE = phoneBandLattice(12)
export const BAND_TOOLS = bandLattice(19)
export const BAND_TOOLS_PHONE = phoneBandLattice(19)
export const BAND_VALUES = bandLattice(14)
export const BAND_VALUES_PHONE = phoneBandLattice(14)
export const BAND_TECH = bandLattice(15)
export const BAND_TECH_PHONE = phoneBandLattice(15)

/** Divider strip: 20x1 row. The middle lights first and the signal runs left and right. */
export const DIVIDER: Lattice = buildLattice({
  cols: 20,
  rows: 1,
  rect: { x: 0, y: 0, w: 1920, h: 120 },
  cellFill: randomCells(20, 11, F_SHARE, T_SHARE),
})

/** Dense footer strip: 24x5 = 120 nodes, still under the shader's 128-node limit. */
export const FOOTER: Lattice = buildLattice({
  cols: 24,
  rows: 5,
  rect: { x: 0, y: 0, w: 1920, h: 420 },
  cellFill: randomCells(120, 23, F_SHARE, T_SHARE),
})
