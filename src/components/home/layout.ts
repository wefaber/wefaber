import type { Layout } from './shape'

/** Sizes the drawing canvas to the window and reads the shared layout the intro, transition and panel use. */
export function measureLayout(canvas: HTMLCanvasElement, foot: number): Layout {
  const w = window.innerWidth
  const h = window.innerHeight
  const portrait = w < h
  const kx = w / 1920
  const ky = h / 1080
  const k = portrait ? w / 700 : Math.min(kx, ky)
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
  canvas.width = w * dpr
  canvas.height = h * dpr
  // Exactly what was measured: on iOS 100vh is taller than the window, which stretches the drawing.
  canvas.style.width = `${w}px`
  canvas.style.height = `${h}px`
  return {
    w,
    h,
    portrait,
    kx,
    ky,
    k,
    header: portrait ? 132 : 201 * ky,
    band: 102 * k,
    circle: Math.min(308 * k, w * 0.44),
    px: portrait ? 10 : 207 * kx,
    panelTop: portrait ? h * 0.84 : 950 * ky,
    foot,
    dpr,
  }
}
