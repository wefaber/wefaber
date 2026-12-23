export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t
export const ease = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2
/** Eased 0..1 progress of t between a and b. */
export const phase = (t: number, a: number, b: number) =>
  ease(clamp((t - a) / (b - a)))

/** Seconds one screen of scroll takes to play, however fast the page itself moves. */
export const SCREEN_SECONDS = 1.3

/** Moves the drawn scroll position toward the real one. */
export function follow(shown: number, target: number, seconds: number) {
  const gap = target - shown
  // Scrolled or clicked past more than one section: skip to the last one.
  if (Math.abs(gap) > 1.25) return target - Math.sign(gap)
  const step = seconds / SCREEN_SECONDS
  return shown + clamp(gap, -step, step)
}
