// Hive engine as used by the site: framework-agnostic (no React). The whole engine lives in
// the Hive lab (herramientas/hive); this folder is the subset the wefaber.net strips, intro and
// orb monogram need, ported as-is so the shader and animations stay identical.
export { ease, gauss, mulberry, clamp01 } from './rng'
export {
  buildLattice,
  makeLattice,
  neighbours,
  randomCells,
  strands,
  type Lattice,
  type LatticeSpec,
} from './lattice'
export { bfs, dataGraph, randomGraph, type GEdge, type Graph } from './graph'
export { COLORS, LAB } from './formats'
export {
  DEFAULT_PARAMS,
  MAX_BLOBS,
  MAX_LINKS,
  MAX_NODES,
  Renderer,
  SHAPES,
  gpuInfo,
  sharedRenderer,
} from './renderer'
export { makeAnim, makeAnims } from './animations'
export {
  INTRO_COLORS,
  INTRO_DURATION,
  INTRO_FALL_OVERSHOOT,
  INTRO_FALL_SECONDS,
  INTRO_OTHER_SCALE,
  INTRO_TIMING,
  introLattice,
  planIntro,
  type IntroPlan,
} from './intro'
export {
  flashBlobs,
  tip,
  type Anim,
  type Frame,
  type Link,
  type Params,
} from './animations/shared'
export {
  mountHive,
  type HiveHandle,
  type HiveOptions,
  type HiveState,
} from './mount'
export {
  HIVE,
  HIVE_DAYS,
  HIVE_MONOS,
  TOKEN,
  VARIANTS,
  hiveMonoSvg,
  type Hive,
  type NodeShape,
  type Variant,
  type VariantId,
} from './svg'
export type {
  AnimId,
  Cell,
  Colors,
  LabNode,
  LinkMode,
  Rect,
  ShapeId,
} from './types'
