// Deterministic randomness and small math helpers. Seeded generators are what make an export
// reproducible: the same seed always builds the same graph and the same frame data.
export function mulberry(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
export const clamp01 = (x: number) => Math.min(1, Math.max(0, x))
export const ease = (x: number) => 1 - Math.pow(1 - clamp01(x), 3) // ease-out cubic; no overshoot
export const gauss = (x: number, s: number) => Math.exp(-(x * x) / (2 * s * s))
/** Yield to the event loop without timers: a MessageChannel is not throttled in background tabs. */
export const nextTask = () =>
  new Promise<void>((resolve) => {
    const ch = new MessageChannel()
    ch.port1.onmessage = () => resolve()
    ch.port2.postMessage(0)
  })
