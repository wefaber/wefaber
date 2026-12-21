// mountHive: the animated grid alone, in any container. This is the piece the lab pages and the
// brand mockups embed; reduced motion paints the still frame and never loops.
import { makeAnims } from './animations'
import type { Params } from './animations/shared'
import { COLORS, LAB } from './formats'
import type { Lattice } from './lattice'
import { mulberry } from './rng'
import { DEFAULT_PARAMS, SHAPES, sharedRenderer } from './renderer'
import type { AnimId, LinkMode, ShapeId } from './types'

export type { AnimId, LinkMode, ShapeId }

export interface HiveOptions {
  anim?: AnimId
  variant?: string
  shape?: ShapeId
  links?: LinkMode
  params?: Partial<Params>
  /** Fill the canvas with the variant ground (default). `false` leaves it transparent, to sit over any page. */
  ground?: boolean
  /** `false` plays one loop and holds the last frame. */
  loop?: boolean
  /** A lattice from a format layout; the default is the lab's 20×4 days. */
  lattice?: Lattice
  /** Seed of the first loop; every following loop uses the next one. */
  seed?: number
}
export interface HiveState {
  anim: AnimId
  variant: string
  shape: ShapeId
  links: LinkMode
  P: Params
}
export interface HiveHandle {
  canvas: HTMLCanvasElement
  state: HiveState
  /**
   * Change anything live. Only a *changed* animation or link mode restarts the loop; cell,
   * variant and params apply to the running frame in place, so sliders can be watched live.
   */
  set(patch: Partial<Omit<HiveState, 'P'>> & { P?: Partial<Params> }): void
  restart(): void
  /**
   * Freeze the clock without resetting it: the loop stops painting and, on resume, continues
   * from the same t. For strips that animate only while visible in a scroll container.
   */
  setPaused(paused: boolean): void
  paused: boolean
  length(): number
  /** Hold on the last frame instead of looping. */
  hold: boolean
  destroy(): void
}

/**
 * Mounts the animated grid (no wordmark, no chrome) into `container` as one canvas that is
 * full width and has the band's aspect ratio. Transparent where empty. Reduced motion shows the
 * still frame and never loops.
 */
export function mountHive(
  container: HTMLElement,
  options: HiveOptions = {},
): HiveHandle {
  const L = options.lattice ?? LAB
  const canvas = document.createElement('canvas')
  Object.assign(canvas.style, {
    display: 'block',
    width: '100%',
    height: 'auto',
    aspectRatio: `${L.band.w} / ${L.band.h}`,
  })
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('Canvas 2D no disponible')
  sharedRenderer() // fail fast (and visibly) when WebGL2 is missing
  const anims = makeAnims(L)
  const state: HiveState = {
    anim: options.anim ?? 'pulse',
    variant:
      options.variant && COLORS[options.variant] ? options.variant : 'primary',
    shape: options.shape ?? 'circle',
    links: options.links ?? 'random',
    P: { ...DEFAULT_PARAMS, ...options.params },
  }
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
  const withGround = options.ground !== false
  let seed = options.seed ?? 1
  let t0 = performance.now()
  let raf = 0
  let alive = true
  let paused = false
  let pauseStartedAt = 0

  const handle: HiveHandle = {
    canvas,
    state,
    hold: options.loop === false,
    get paused() {
      return paused
    },
    length: () => anims[state.anim].length(),
    set(patch) {
      // Restart only when the value actually changes: callers pass the whole control state on
      // every slider move, and that must never reset time or the random graph.
      const redo =
        (patch.anim !== undefined && patch.anim !== state.anim) ||
        (patch.links !== undefined && patch.links !== state.links)
      const { P, ...rest } = patch
      Object.assign(state, rest)
      if (P) Object.assign(state.P, P)
      applyGround()
      if (redo) restart()
      else if (reduce) paint(anims[state.anim].still())
    },
    setPaused(next) {
      if (next === paused) return
      paused = next
      if (next) pauseStartedAt = performance.now()
      else t0 += performance.now() - pauseStartedAt // resume from the frozen frame
    },
    restart: () => restart(),
    destroy() {
      alive = false
      cancelAnimationFrame(raf)
      ro.disconnect()
      canvas.remove()
    },
  }
  const applyGround = () => {
    canvas.style.background = withGround
      ? COLORS[state.variant]!.ground
      : 'transparent'
  }
  // Draws through the app's single WebGL2 context, then copies the result into this canvas.
  const paint = (t: number) => {
    const dpr = Math.min(2, devicePixelRatio || 1)
    const w = Math.round(canvas.clientWidth * dpr)
    const h = Math.round(canvas.clientHeight * dpr)
    if (w < 1 || h < 1) return
    if (canvas.width !== w || canvas.height !== h)
      Object.assign(canvas, { width: w, height: h })
    const gl = sharedRenderer()
    gl.render(
      anims[state.anim].frame(t, state.P),
      COLORS[state.variant]!,
      SHAPES[state.shape],
      state.P,
      L,
      { w, h },
    )
    ctx.clearRect(0, 0, w, h)
    gl.blit(ctx, w, h)
  }
  const restart = () => {
    anims[state.anim].reset(mulberry(seed++), state.links)
    t0 = performance.now()
    if (reduce) paint(anims[state.anim].still())
  }
  // Reduced motion paints once, so it has to repaint when the canvas gets a size. A paused strip
  // repaints its held frame so a resize never leaves it blank.
  const ro = new ResizeObserver(() => {
    if (reduce) paint(anims[state.anim].still())
    else if (paused) paint(Math.max(0, (pauseStartedAt - t0) / 1000))
  })
  ro.observe(canvas)

  applyGround()
  container.append(canvas)
  restart()
  // First frame straight away: a strip that starts frozen (off screen or user-paused) is never
  // an empty canvas.
  if (!reduce) paint(0)
  if (!reduce) {
    const loop = (now: number) => {
      if (!alive) return
      // While paused the clock stands still: resetting t0 inside the pause would make the
      // resume offset in setPaused (t0 += paused span) push t into the future and blank the strip.
      if (!paused && container.getClientRects().length > 0) {
        const a = anims[state.anim]
        let t = Math.max(0, (now - t0) / 1000)
        if (t > a.length()) {
          if (handle.hold) t = a.length()
          else {
            a.reset(mulberry(seed++), state.links)
            t0 = now
            t = 0
          }
        }
        paint(t) // only while visible and running
      }
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
  }
  return handle
}
