// The two extra lattices of the "En wefaber.net" placements (Hive lab v0.3.0), built with the
// same seeds so the strips keep the exact shapes and rhythms approved in the lab. The hero band
// uses LAB (the real 80 days) directly from the engine.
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
