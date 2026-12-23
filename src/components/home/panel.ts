/** The products panel and the footer that joins it with inverted corners. */
import { clamp, ease, lerp } from './math'
import { FOOT } from './screens'
import type { Layout } from './shape'

export function panelTop(m: Layout, s: number) {
  return lerp(m.panelTop, m.portrait ? m.header : 201 * m.ky, ease(clamp(s)))
}

export function drawPanel(
  panel: HTMLElement,
  footer: HTMLElement,
  m: Layout,
  s: number,
) {
  const radius = 115 * m.k * (m.portrait ? 0.5 : 1)
  const foot = clamp(s - FOOT)
  const height = m.foot
  const side = m.portrait ? lerp(m.px, 26, foot) : m.px
  const shown = s > 0.002
  Object.assign(panel.style, {
    left: `${side}px`,
    right: `${side}px`,
    top: `${panelTop(m, s)}px`,
    bottom: `${Math.max(0, height * foot - 1)}px`,
    borderRadius: `${radius}px ${radius}px 0 0`,
    opacity: shown ? '1' : '0',
    visibility: shown ? 'visible' : 'hidden',
  })
  const corner = Math.min(side, radius * 1.4) * clamp(foot * 2)
  // The panel and the footer's corners fade into the footer over the same distance.
  for (const el of [panel, footer]) {
    el.style.setProperty('--foot', String(clamp(foot * 1.5)))
    el.style.setProperty(
      '--fade',
      `${Math.min(corner, m.portrait ? 64 : 130)}px`,
    )
  }
  footer.style.visibility = foot > 0 ? 'visible' : 'hidden'
  footer.style.translate = `0 ${(1 - foot) * height}px`
  footer.style.setProperty('--px', `${side}px`)
  footer.style.setProperty('--r', `${corner}px`)
}
