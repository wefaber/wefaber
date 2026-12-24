/**
 * The home's footer join on the inner pages: the footer is in the flow there, so the corners and
 * the fade open with how much of it has scrolled into view.
 */
import { createJoin, readColor } from './join'
import { clamp } from './math'

export function watchFooterJoin(
  footer: HTMLElement,
  canvas: HTMLCanvasElement,
) {
  const root = footer.closest<HTMLElement>('.mh')!
  const panel = root.querySelector<HTMLElement>('.brand-panel')!
  const draw = createJoin(canvas)

  const paint = () => {
    const box = footer.getBoundingClientRect()
    const open = clamp((window.innerHeight - box.top) / box.height)
    const side = panel.offsetLeft
    // A phone's side margin is too narrow to size the fade by: the corner stretches instead.
    const portrait = window.innerWidth <= 700
    const max = portrait ? 60 : Math.min(side, 190)
    const corner = (portrait ? side : max) * open
    const fade = max * open
    // The footer's colour stops under the panel's content.
    const room = parseFloat(getComputedStyle(panel).paddingBottom)
    draw(
      { side, corner, fade, soft: Math.min(fade, room), max },
      box.width,
      readColor(root, '--node'),
      readColor(canvas, '--base'),
    )
  }

  const theme = new MutationObserver(paint)
  theme.observe(root, { attributeFilter: ['data-theme'] })
  // A section picked from the menu changes the page's height without a scroll.
  const size = new ResizeObserver(paint)
  size.observe(root)
  window.addEventListener('scroll', paint, { passive: true })
  window.addEventListener('resize', paint)
  return () => {
    theme.disconnect()
    size.disconnect()
    window.removeEventListener('scroll', paint)
    window.removeEventListener('resize', paint)
  }
}
