// Shared vocabulary of the hive engine: cell states, geometry and ids. No runtime code lives here
// so every module can depend on these types without creating import cycles.
export type Cell = 'F' | 'T' | 'R' // F core, T agent node, R empty ring
export interface LabNode {
  x: number
  y: number
  r: number
  c: number
  cell: Cell
}
export interface Rect {
  x: number
  y: number
  w: number
  h: number
}
export interface Colors {
  ground: string
  mark: string
  signal: string
}
/** `row` is the single-row divider animation: it is not offered in the lab pickers. */
export type AnimId = 'pulse' | 'fill' | 'fungus' | 'row'
export type ShapeId = 'circle' | 'hex' | 'rhex'
export type LinkMode = 'random' | 'data'
