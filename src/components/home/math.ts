export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t
export const ease = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2
/** Eased 0..1 progress of t between a and b. */
export const phase = (t: number, a: number, b: number) =>
  ease(clamp((t - a) / (b - a)))

/** Seconds one screen of scroll takes to play, however fast the page itself moves. */
export const SCREEN_SECONDS = 1.3

/** The same on touch screens, where a lagging page reads as a slow one. */
export const TOUCH_SCREEN_SECONDS = 0.7

/** Moves the drawn scroll position toward the real one. */
export function follow(
  shown: number,
  target: number,
  seconds: number,
  screenSeconds = SCREEN_SECONDS,
) {
  const gap = target - shown
  // Scrolled or clicked past more than one section: skip to the last one.
  // 1.4 clears the longest single step, last tab to footer (1.3).
  // Land on a whole screen, so a fling never shows a section stopped half open.
  if (Math.abs(gap) > 1.4)
    return gap > 0 ? Math.ceil(target) - 1 : Math.floor(target) + 1
  const step = seconds / screenSeconds
  return shown + clamp(gap, -step, step)
}
