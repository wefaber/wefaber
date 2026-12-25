/** The wordmark, slogan, nav and tagline: everything above the panel, from intro to header. */
import { clamp, ease, lerp, phase } from './math'
import { ABOUT } from './screens'
import { INTRO_END, type Layout } from './shape'

export interface HeaderElements {
  readonly mark: HTMLElement
  readonly slogan: HTMLElement
  readonly heading: HTMLElement
  readonly nav: HTMLElement
  readonly tagline: HTMLElement
  readonly backers: HTMLElement
}

export function placeNav(nav: HTMLElement, m: Layout) {
  const nh = clamp(54 * m.k, m.portrait ? 36 : 40, 54)
  // The strand gives way so the five items fit a 320px phone with a side margin.
  const gap = Math.min(12, Math.max(6, m.w * 0.024))
  const sw = m.portrait
    ? Math.min(150, Math.max(104, m.w - 26 - 4 * nh - 4 * gap))
    : 190
  nav.style.setProperty('--nh', `${nh}px`)
  nav.style.setProperty('--sw', `${sw}px`)
  nav.style.right = `${m.portrait ? 14 : 315 * m.kx}px`
  nav.style.top = `${m.portrait ? 72 : 111 * m.ky - nh / 2}px`
}

function drawMark(
  mark: HTMLElement,
  m: Layout,
  markW: number,
  markH: number,
  t: number,
  s: number,
) {
  const head = ease(clamp(s))
  const open = phase(t, 5900, INTRO_END)
  const big = 92 * m.k
  const small = m.portrait ? 26 : clamp(45 * m.k, 22, 45)
  const mid = m.portrait ? 30 : 64 * m.k
  let size = lerp(big, mid, Math.max(phase(t, 3400, 5200), open))
  const y = lerp(m.h / 2, m.portrait ? 40 : 128 * m.ky, open)
  // While the bar is an orb, the wordmark squeezes with it.
  if (open < 0.35) {
    const hw = lerp(
      lerp(m.w * 0.6, m.band, phase(t, 3400, 4000)),
      m.circle,
      phase(t, 4000, 5200),
    )
    size = Math.min(size, (hw * 2 * 0.8 * 100) / markW)
  }
  const scale = lerp(size, small, head) / 100
  const left = lerp(
    m.w / 2 - (markW * scale) / 2,
    m.portrait ? 16 : 315 * m.kx,
    head,
  )
  const top = lerp(y, m.portrait ? 40 : 111 * m.ky, head) - (markH * scale) / 2
  mark.style.transform = `translate(${left}px, ${top}px) scale(${scale})`
  mark.style.color =
    phase(t, 900, 1600) > 0.55 && open < 0.35 ? 'var(--on-node)' : 'var(--text)'
}

function drawTitles(els: HeaderElements, m: Layout, t: number, s: number) {
  const size = m.portrait ? 24 : clamp(52 * m.k, 20, 52)
  for (const [el, at, from, interactive] of [
    [els.slogan, 0.48, 5900, true],
    [els.heading, 0.8, 6600, false],
  ] as const) {
    const show = phase(t, from, INTRO_END) * (1 - clamp(s * 2.5))
    el.style.fontSize = `${size}px`
    el.style.top = `${m.h * at - size * 0.6}px`
    el.style.opacity = String(show)
    el.style.translate = `0 ${-clamp(s) * 90}px`
    el.style.pointerEvents = interactive && show > 0.9 ? 'auto' : 'none'
  }
}

/** The backers hold the middle of the first screen and leave with the slogan. */
function drawBackers(el: HTMLElement, m: Layout, t: number, s: number) {
  const show = phase(t, 6600, INTRO_END) * (1 - clamp(s * 2.5))
  el.style.top = `${m.h * 0.59}px`
  el.style.opacity = String(show)
  el.style.translate = `0 ${-clamp(s) * 90}px`
  el.style.visibility = show > 0 ? 'visible' : 'hidden'
}

/** In the last section the header carries the slogan instead of the wordmark. */
function drawTagline(els: HeaderElements, m: Layout, s: number) {
  const swap = clamp((s - ABOUT + 0.6) / 0.5)
  // One leaves before the other arrives: they share a spot and must not overlap.
  const leaving = clamp(swap * 2)
  const arriving = clamp(swap * 2 - 1)
  els.mark.style.opacity = String(1 - leaving)
  Object.assign(els.tagline.style, {
    opacity: String(arriving),
    visibility: arriving > 0 ? 'visible' : 'hidden',
    pointerEvents: arriving > 0.9 ? 'auto' : 'none',
    left: `${m.portrait ? 16 : 315 * m.kx}px`,
    top: `${m.portrait ? 40 : 111 * m.ky}px`,
    fontSize: `${m.portrait ? 16 : clamp(34 * m.k, 18, 34)}px`,
  })
}

export function drawHeader(
  els: HeaderElements,
  m: Layout,
  mark: { w: number; h: number },
  t: number,
  s: number,
) {
  const head = ease(clamp(s))
  drawMark(els.mark, m, mark.w, mark.h, t, s)
  drawTitles(els, m, t, s)
  drawBackers(els.backers, m, t, s)
  els.nav.style.opacity = String(head)
  els.nav.style.visibility = head > 0.05 ? 'visible' : 'hidden'
  drawTagline(els, m, s)
}
