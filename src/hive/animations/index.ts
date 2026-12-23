// One place that maps an animation id to its implementation for a given lattice.
import type { Lattice } from '../lattice'
import type { AnimId } from '../types'
import { fillAnim } from './fill'
import { fungusAnim } from './fungus'
import { pulseAnim } from './pulse'
import { rowAnim } from './row'
import type { Anim } from './shared'

export function makeAnim(id: AnimId, L: Lattice): Anim {
  switch (id) {
    case 'pulse':
      return pulseAnim(L)
    case 'fill':
      return fillAnim(L)
    case 'fungus':
      return fungusAnim(L)
    case 'row':
      return rowAnim(L)
  }
}

export function makeAnims(L: Lattice): Record<AnimId, Anim> {
  return {
    pulse: pulseAnim(L),
    fill: fillAnim(L),
    fungus: fungusAnim(L),
    row: rowAnim(L),
  }
}
