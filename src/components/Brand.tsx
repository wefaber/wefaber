import { ArrowUpRight } from 'runeicons-react'

/** Hive brand pieces under /public/hive, generated from the hive engine. */
export const HIVE = {
  mono: '/hive/mono.svg',
  tileWide: '/hive/tile-wide-primary.svg',
  days: '/hive/days-light.svg',
  footer: '/hive/footer-light.svg',
} as const

/**
 * Hive 6 circulo monogram: bosque on lime-600. Decorative whenever the
 * wordmark sits beside it, so the image carries an empty alt.
 */
export function Mono({ size = 30 }: { size?: number }) {
  return (
    <img
      src={HIVE.mono}
      alt=""
      width={size}
      height={size}
      decoding="async"
      style={{
        width: size,
        height: size,
        borderRadius: Math.round(size * 0.27),
      }}
      className="shrink-0"
    />
  )
}

/** The T node glyph from the hive vocabulary: ring, air, core. Decorative bullet. */
export function NodeGlyph({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <circle cx="12" cy="12" r="9.6" stroke="currentColor" strokeWidth="2.6" />
      <circle cx="12" cy="12" r="3.4" fill="currentColor" />
    </svg>
  )
}

/** Arrow nudge used inside links and buttons. Rune icons take only a size prop. */
export function ArrowUpRightIcon({ size = 16 }: { size?: number }) {
  return (
    <span
      aria-hidden="true"
      className="inline-flex transition-transform duration-300 ease-[var(--ease-out-expo)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
    >
      <ArrowUpRight size={size} />
    </span>
  )
}
