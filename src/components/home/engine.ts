/**
 * Drives the home from one rAF loop: intro time, then scroll position. It writes styles straight
 * to the DOM React rendered, and reports the few changes React has to know about.
 */
import { isFrozen } from './freeze'
import { drawHeader, placeNav, type HeaderElements } from './header'
import { clamp, follow, SCREEN_SECONDS, TOUCH_SCREEN_SECONDS } from './math'
import { createJoin } from './join'
import { drawPanel, panelTop } from './panel'
import {
  ABOUT,
  hashScreen,
  sectionScroll,
  STEP,
  TABS,
  TOOLS,
  TOOLS_AT,
} from './screens'
import { createShape, INTRO_END, type Layout, type Palette } from './shape'
import { createTransitions } from './transitions'

/** Once per page load: coming back from another page of the site does not replay it. */
let introSeen = false

export interface MorphEvents {
  /** The about tab the scroll position calls for. */
  tab(index: number): void
  /** The tool the scroll position calls for. */
  tool(index: number): void
  /** The product section in front. */
  section(index: number): void
  /** Ether's size in pixels while its section is near, 0 otherwise. */
  ether(size: number): void
}

function find<T extends HTMLElement = HTMLElement>(
  root: HTMLElement,
  name: string,
): T {
  const el = root.querySelector<T>(`[data-mh="${name}"]`)
  if (!el) throw new Error(`home: missing [data-mh="${name}"]`)
  return el
}

function measure(els: {
  mark: HTMLElement
  canvas: HTMLCanvasElement
  footer: HTMLElement
}) {
  const { mark, canvas, footer } = els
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
  mark.style.fontSize = '100px'
  const layout: Layout = {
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
    foot: footer.offsetHeight,
    dpr,
  }
  return { layout, mark: { w: mark.offsetWidth, h: mark.offsetHeight } }
}

function readColor(root: HTMLElement, name: string): [number, number, number] {
  const hex = getComputedStyle(root).getPropertyValue(name).trim()
  const channel = (i: number) => parseInt(hex.slice(i, i + 2), 16) / 255
  return [channel(1), channel(3), channel(5)]
}

/** Not for a link to a section or reduced motion. */
function introPlays(reduced: boolean) {
  return !reduced && !window.location.hash && !introSeen
}

export function startMorph(root: HTMLElement, events: MorphEvents) {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  // Touch screens get the short catch-up.
  const touch = window.matchMedia('(pointer: coarse)').matches
  const screenSeconds = touch ? TOUCH_SCREEN_SECONDS : SCREEN_SECONDS
  const canvas = find<HTMLCanvasElement>(root, 'canvas')
  const els: HeaderElements = {
    mark: find(root, 'mark'),
    slogan: find(root, 'slogan'),
    heading: find(root, 'heading'),
    nav: find(root, 'nav'),
    tagline: find(root, 'tagline'),
    backers: find(root, 'backers'),
  }
  const panel = find(root, 'panel')
  const footer = find(root, 'footer')
  const skip = find(root, 'skip')
  const join = find<HTMLCanvasElement>(root, 'join')
  const drawJoin = createJoin(join)
  const slides = [...root.querySelectorAll<HTMLElement>('[data-slide]')]
  const drawShape = createShape(canvas)
  const drawSections = createTransitions(root, slides, reduced)
  const stops = new AbortController()

  let skipped = !introPlays(reduced)
  let start = performance.now()
  let measured: ReturnType<typeof measure>
  let palette: Palette
  /** The panel's colour under the footer. */
  let base: Palette[0]
  let drawn = ''
  let raf = 0
  let tab = 0
  let tool = 0
  let section = 0
  let ether = 0
  /** The position on screen, which trails the scroll; null jumps straight to it. */
  let shown: number | null = null
  let last = 0

  const time = (now: number) =>
    skipped ? INTRO_END : Math.min(INTRO_END, now - start)

  function remeasure() {
    root.style.setProperty('--vh', `${window.innerHeight}px`)
    measured = measure({ mark: els.mark, canvas, footer })
    placeNav(els.nav, measured.layout)
    palette = [readColor(root, '--node'), readColor(root, '--on-node')]
    base = readColor(join, '--base')
    drawn = ''
    shown = null
  }

  /** Tells React what changed; it re-renders only on these. */
  function report(front: number, pos: number, s: number) {
    const stepAt = (from: number, count: number) =>
      clamp(Math.round((s - from) / STEP), 0, count - 1)
    const nextTab = stepAt(ABOUT, TABS)
    if (s > ABOUT - 0.5 && nextTab !== tab) events.tab((tab = nextTab))
    const nextTool = stepAt(TOOLS_AT, TOOLS)
    if (s < ABOUT && nextTool !== tool) events.tool((tool = nextTool))
    if (front !== section) events.section((section = front))
    const { h, w } = measured.layout
    const size = pos > 2 && pos < 4 ? Math.min(230, h * 0.25, w * 0.48) : 0
    if (!size !== !ether) events.ether((ether = size))
  }

  function draw(t: number, seconds: number) {
    const m = measured.layout
    const done = t >= INTRO_END
    const target = done ? window.scrollY / m.h : 0
    shown =
      shown === null || reduced || !done
        ? target
        : follow(shown, target, seconds, screenSeconds)
    const s = shown
    const key = `${t}|${s}`
    if (key === drawn) return
    drawn = key
    document.body.style.overflowY = done ? 'auto' : 'hidden'
    skip.hidden = done
    if (done) introSeen = true
    // The canvas only shows until the panel takes over; no crossfade between them.
    if (s <= 0.002) drawShape(t, m, palette)
    canvas.style.opacity = done && s > 0.002 ? '0' : '1'
    drawHeader(els, m, measured.mark, t, s)
    drawPanel(panel, footer, m, s, (shape, width) =>
      drawJoin(shape, width, palette[0], base),
    )
    const { current, pos } = drawSections(m, sectionScroll(s), panelTop(m, s))
    report(current, pos, s)
  }

  function frame(now: number) {
    const elapsed = now - last
    last = now
    raf = requestAnimationFrame(frame)
    // Holding the intro clock too, so it resumes where it was.
    if (isFrozen()) return void (start += elapsed)
    // Capped so a tab that was hidden does not finish the animation in one step.
    draw(time(now), Math.min(0.05, elapsed / 1000))
  }

  /**
   * A phone's URL bar resizes the window while it scrolls. Measuring again then moves the snap
   * stops under the finger, so a change of height alone is ignored there.
   */
  function resize() {
    const m = measured?.layout
    const urlBar =
      touch &&
      m?.w === window.innerWidth &&
      Math.abs(window.innerHeight - m.h) < 160
    if (!urlBar) remeasure()
  }

  function goto(screen: number, smooth = false) {
    skipped = true
    if (!smooth) shown = null
    window.scrollTo({
      top: screen * (measured?.layout.h ?? window.innerHeight),
      behavior: smooth && !reduced ? 'smooth' : 'instant',
    })
  }

  const gotoHash = () => {
    const screen = hashScreen(window.location.hash)
    if (screen !== null) goto(screen)
  }

  function skipIntro(e: Event) {
    // Not from tools laid over the page (the annotate bar), nor while they hold it still.
    const from = e.target
    const onTop =
      from instanceof Element && !from.contains(root) && !root.contains(from)
    if (onTop || isFrozen()) return
    if (e instanceof KeyboardEvent) {
      if (!['Escape', 'ArrowDown', ' ', 'Tab'].includes(e.key)) return
    }
    if (performance.now() - start < INTRO_END) skipped = true
  }

  const listen = { signal: stops.signal, passive: true }
  for (const type of ['wheel', 'touchstart', 'pointerdown', 'keydown'])
    window.addEventListener(type, skipIntro, listen)
  window.addEventListener('resize', resize, listen)
  window.addEventListener('hashchange', gotoHash, listen)
  const restoration = window.history.scrollRestoration
  window.history.scrollRestoration = 'manual'

  void document.fonts
    .load('100px "Special Gothic Variable"')
    .catch(() => [])
    .then(() => {
      if (stops.signal.aborted) return
      remeasure()
      start = last = performance.now()
      root.dataset.ready = ''
      gotoHash()
      raf = requestAnimationFrame(frame)
    })

  return {
    goto,
    replay() {
      window.scrollTo(0, 0)
      skipped = false
      start = performance.now()
    },
    /** After a theme or language change: read colour and sizes again and redraw. */
    repaint: remeasure,
    stop() {
      stops.abort()
      cancelAnimationFrame(raf)
      document.body.style.overflowY = ''
      window.history.scrollRestoration = restoration
    },
  }
}

export type Morph = ReturnType<typeof startMorph>
