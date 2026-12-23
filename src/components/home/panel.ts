/** The products panel and the footer that joins it with inverted corners. */
import { clamp, ease, lerp, phase } from './math'
import type { Join } from './join'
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
  drawJoin: (join: Join, width: number) => void,
) {
  const radius = 115 * m.k * (m.portrait ? 0.5 : 1)
  // The same curve as the panel and the sections, not the raw scroll.
  const foot = ease(clamp(s - FOOT))
  const height = m.foot
  // The corners finish halfway, on the same curve, so they never stop at full speed.
  const join = phase(s, FOOT, FOOT + 0.5)
  const side = m.portrait ? lerp(m.px, 26, foot) : m.px
  const shown = s > 0.002
  // Read before the writes below, so it costs no extra layout.
  const width = footer.clientWidth
  Object.assign(panel.style, {
    left: `${side}px`,
    right: `${side}px`,
    top: `${panelTop(m, s)}px`,
    bottom: `${Math.max(0, height * foot - 1)}px`,
    borderRadius: `${radius}px ${radius}px 0 0`,
    // Safari drops the rounded overflow clip while a child is masked or animating; this one holds.
    clipPath: `inset(0 round ${radius}px ${radius}px 0 0)`,
    opacity: shown ? '1' : '0',
    visibility: shown ? 'visible' : 'hidden',
  })
  const corner = Math.min(side, radius * 2) * join
  // A phone's side margin is too narrow to size the fade by: the corner stretches instead.
  const max = m.portrait ? 60 : Math.min(side, radius * 2, 190)
  const fade = m.portrait ? max * join : Math.min(corner, max)
  // The space under the last about tab: the heading is gone and the list is about 255px.
  const room = Math.max(60, m.h - height - 201 * m.ky - 255)
  const soft = m.portrait ? fade : Math.min(fade, room)
  // The about slide makes room for the footer.
  panel.style.setProperty('--foot', String(phase(s, FOOT, FOOT + 0.67)))
  footer.style.visibility = foot > 0 ? 'visible' : 'hidden'
  if (foot > 0) drawJoin({ side, corner, fade, soft, max }, width)
  footer.style.translate = `0 ${(1 - foot) * height}px`
}
