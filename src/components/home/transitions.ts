/**
 * How each product section opens: the first one under a wave that comes down from the top, the
 * rest under a circle on the view's centre axis. The seam layers soften the moving edge.
 */
import { circleFront, createFx, waveFront, type Front } from './fx'
import { clamp, ease, lerp } from './math'
import type { Layout } from './shape'

interface Wave {
  readonly h: number
  readonly height: number
  /** Where the edge sits inside the image, its swing, and how far it spills. */
  readonly base: number
  readonly amp: number
  readonly reach: number
  fill: string
  band: string
}

/**
 * Firefox repaints an SVG mask on the CPU every time it moves, blur included (about 10 fps over a
 * full panel), so the SVG is drawn once and the mask becomes its pixels. Half size: it is a blur.
 */
function rasterise(wave: Wave, key: 'fill' | 'band') {
  const svg = new Image()
  svg.onload = () => {
    const canvas = document.createElement('canvas')
    canvas.width = 500
    canvas.height = Math.round(wave.height / 2)
    canvas.getContext('2d')?.drawImage(svg, 0, 0, canvas.width, canvas.height)
    wave[key] = `url("${canvas.toDataURL()}")`
  }
  svg.src = wave[key].slice(5, -2)
}

/** A static wave mask; only its position moves. */
function buildWave(m: Layout, h: number): Wave {
  const amp = Math.min(m.h * 0.05, 48)
  const blur = Math.min(m.w, m.h) * 0.022
  const height = Math.ceil(h + 3 * amp + 6 * blur)
  const base = height - amp - 2 * blur
  const curve = `Q -125 ${base + 2 * amp} 0 ${base} T 250 ${base} T 500 ${base} T 750 ${base} T 1000 ${base} T 1250 ${base}`
  const svg = (shape: string) =>
    `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1000 ${height}' width='1000' height='${height}' preserveAspectRatio='none'><filter id='b' filterUnits='userSpaceOnUse' x='-300' y='-300' width='1600' height='${height + 600}'><feGaussianBlur stdDeviation='0 ${blur}'/></filter>${shape}</svg>`)}")`
  const wave: Wave = {
    h,
    height,
    base,
    amp,
    reach: amp + 2 * blur,
    fill: svg(
      `<path filter='url(#b)' fill='#000' d='M -250 -300 L -250 ${base} ${curve} L 1250 -300 Z'/>`,
    ),
    band: svg(
      `<path filter='url(#b)' fill='none' stroke='#000' stroke-width='${blur * 5}' d='M -250 ${base} ${curve}'/>`,
    ),
  }
  rasterise(wave, 'fill')
  rasterise(wave, 'band')
  return wave
}

const tile = (w: number) => Math.max(w, 900)
const drift = (p: number) => p * 220
/** The edge runs from above the panel to below it, whatever height the panel has by then. */
const waveY = (wave: Wave, p: number, panel: number) =>
  lerp(-wave.reach, panel + wave.reach, p)

function setWave(
  el: HTMLElement,
  w: number,
  wave: Wave,
  image: string,
  p: number,
  panel: number,
) {
  Object.assign(el.style, {
    maskImage: image,
    maskRepeat: 'repeat-x',
    maskSize: `${tile(w)}px ${wave.height}px`,
    maskPosition: `${drift(p)}px ${waveY(wave, p, panel) - wave.base}px`,
  })
}

/** The same curve as the mask, as a function of x, for the glyphs that ride it. */
function waveLine(w: number, wave: Wave, p: number, panel: number) {
  const size = tile(w)
  const y = waveY(wave, p, panel)
  return (x: number) => {
    const u = ((((x - drift(p)) % size) + size) % size) * (1000 / size)
    return y + wave.amp * Math.sin((Math.PI * (u + 250)) / 250)
  }
}

interface Seam {
  readonly p: number
  readonly index: number
  readonly radius: number
}

export function createTransitions(
  root: HTMLElement,
  slides: readonly HTMLElement[],
  reduced: boolean,
) {
  const seams = [...root.querySelectorAll<HTMLElement>('[data-seam]')]
  const tone = (node: Element, name: string) =>
    getComputedStyle(node).getPropertyValue(name)
  let wave: Wave | undefined
  const drawFx = createFx(root.querySelector<HTMLCanvasElement>('.mh-fx')!)

  function drawEdge(m: Layout, seam: Seam | undefined, panel: number) {
    const size = { width: m.w - 2 * m.px, height: m.h - m.header }
    if (!seam) return drawFx(size, undefined)
    const front: Front =
      seam.index === 0
        ? waveFront(size.width, waveLine(m.w, wave!, seam.p, panel))
        : circleFront(size.width / 2, panel / 2, seam.radius)
    const fg = tone(slides[seam.index]!, '--fg').trim()
    drawFx(size, front, seam.p, fg === '#0d0f06' ? 'dark' : 'light')
  }

  function drawSeams(
    m: Layout,
    seam: Seam | undefined,
    feather: number,
    panel: number,
  ) {
    for (const el of seams) {
      const kind = el.dataset.seam
      const on = seam && (seam.index === 0) === (kind === 'wave')
      el.style.visibility = on ? 'visible' : 'hidden'
      if (!on) continue
      const before = slides[seam.index - 1]
      el.style.setProperty(
        '--old',
        before ? tone(before, '--m1') : tone(root, '--node'),
      )
      el.style.setProperty('--new', tone(slides[seam.index]!, '--m2'))
      if (kind === 'wave') {
        setWave(el, m.w, wave!, wave!.band, seam.p, panel)
        continue
      }
      const strength = Math.sin(seam.p * Math.PI)
      el.style.maskImage = `radial-gradient(circle at 50% 50%, transparent ${seam.radius - 1.8 * feather}px, #000 ${seam.radius}px, transparent ${seam.radius + 1.8 * feather}px)`
      el.style.opacity = String(kind === 'tint' ? strength * 0.4 : strength)
    }
  }

  /** Draws the sections at scroll position s; returns the index of the one in front. */
  return (m: Layout, s: number, top: number) => {
    const pos = clamp(s - 1, 0, slides.length - 1)
    const h = m.h - m.header
    const panel = m.h - top
    if (wave?.h !== h) wave = buildWave(m, h)
    const reach = Math.hypot(m.w - 2 * m.px, m.h - top) / 2
    const feather = Math.min(m.w, m.h) * 0.16
    let seam: Seam | undefined
    slides.forEach((slide, i) => {
      const p = ease(clamp(i === 0 ? s : pos - (i - 1)))
      const radius = lerp(-feather, reach + feather, p)
      if (p >= 1 || reduced) slide.style.maskImage = 'none'
      else if (i === 0) setWave(slide, m.w, wave!, wave!.fill, p, panel)
      else
        slide.style.maskImage = `radial-gradient(circle at 50% 50%, #000 ${radius - feather}px, transparent ${radius + feather}px)`
      slide.style.opacity = String(reduced ? p : 1)
      if (p > 0 && p < 1 && !reduced) seam = { p, index: i, radius }
      slide.style.visibility = p > 0 && pos < i + 1 ? 'visible' : 'hidden'
      slide.style.setProperty('--lift', `${(1 - p) * 80}px`)
    })
    drawSeams(m, seam, feather, panel)
    drawEdge(m, seam, panel)
    const current = Math.round(pos)
    slides.forEach((slide, i) =>
      slide.toggleAttribute('data-live', i === current && !seam && s > 0),
    )
    return { current, pos }
  }
}
