import { useEffect, useRef, useState } from 'react'
import {
  DEFAULT_PARAMS,
  INTRO_COLORS,
  SHAPES,
  introLattice,
  planIntro,
  sharedRenderer,
  type Renderer,
} from '../../hive'

/** The load intro auto-plays once per 24 h per browser (same clock as the Hive lab). */
const INTRO_LAST_KEY = 'wefaber:hive-intro-last-played'
const INTRO_REPLAY_MS = 24 * 60 * 60 * 1000
/** px of soft edge on the dissolving ink cover. */
const FEATHER = 90

function introDue(): boolean {
  try {
    const last = Number(localStorage.getItem(INTRO_LAST_KEY))
    return (
      !Number.isFinite(last) ||
      last <= 0 ||
      Date.now() - last >= INTRO_REPLAY_MS
    )
  } catch {
    return true
  }
}

function markIntroPlayed(): void {
  try {
    localStorage.setItem(INTRO_LAST_KEY, String(Date.now()))
  } catch {
    /* private mode: the intro simply auto-plays again next load */
  }
}

/**
 * Page-load intro (Hive lab, "En wefaber.net"): the viewport starts covered in ink; one lime
 * node pops in at the center, the network spreads until it fills the viewport, then everything
 * dissolves from the center outward with a radial mask. Pure overlay: nothing in the layout
 * moves. The timeline is data (engine/intro.ts); this component only draws it.
 */
function IntroOverlay({ onDone }: { onDone: (() => void) | undefined }) {
  const rootRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const root = rootRef.current
    const canvas = canvasRef.current
    if (!root || !canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) {
      onDone?.()
      return
    }
    let gl: Renderer
    try {
      gl = sharedRenderer()
    } catch {
      // No WebGL2: never leave the ink cover stuck over the page.
      onDone?.()
      return
    }
    const w = root.clientWidth
    const h = root.clientHeight
    const lattice = introLattice(w, h)
    const plan = planIntro(lattice)
    const dpr = Math.min(2, devicePixelRatio || 1)
    const { band } = lattice
    Object.assign(canvas.style, {
      left: `${band.x}px`,
      top: `${band.y}px`,
      width: `${band.w}px`,
      height: `${band.h}px`,
    })
    const cw = Math.round(band.w * dpr)
    const ch = Math.round(band.h * dpr)
    canvas.width = cw
    canvas.height = ch
    const maxR = Math.hypot(w / 2, h / 2)
    const start = performance.now()
    let raf = 0
    let alive = true
    const tick = (now: number) => {
      if (!alive) return
      const T = (now - start) / 1000
      const { frame, hole } = plan.frameAt(Math.min(T, plan.duration))
      gl.render(frame, INTRO_COLORS, SHAPES.circle, DEFAULT_PARAMS, lattice, {
        w: cw,
        h: ch,
      })
      ctx.clearRect(0, 0, cw, ch)
      gl.blit(ctx, cw, ch)
      // inner = radius where the hole's edge begins; at hole 0 the whole cover is solid ink,
      // at hole 1 the soft edge is already past the farthest corner.
      const inner = hole * (maxR + FEATHER) - FEATHER
      const a = Math.max(0, inner)
      const b = Math.max(0, inner + FEATHER)
      const mask = `radial-gradient(circle at 50% 50%, transparent ${a}px, #000 ${b}px)`
      root.style.maskImage = mask
      root.style.setProperty('-webkit-mask-image', mask)
      if (T >= plan.duration) {
        onDone?.()
        return
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => {
      alive = false
      cancelAnimationFrame(raf)
    }
    // Mounted once per play; the parent unmounts it when it is done.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      data-intro
      className="fixed inset-0 z-100 overflow-hidden bg-ink"
    >
      <canvas ref={canvasRef} className="absolute block" />
    </div>
  )
}

/** Mounts the page-load intro on the home page when it is due. */
export function HiveIntro() {
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const reduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    if (!reduced && introDue()) {
      markIntroPlayed()
      setPlaying(true)
    }
  }, [])

  if (!playing) return null
  return <IntroOverlay onDone={() => setPlaying(false)} />
}
