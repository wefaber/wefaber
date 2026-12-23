// Lattices for the "En wefaber.net" placements (Hive lab v0.3.0), built with the same seeds so
// the strips keep the shapes and rhythms approved in the lab.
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
