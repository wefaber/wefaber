import type { ReactNode } from 'react'

/**
 * Entrance used once on load by the hero blocks. A CSS keyframe instead of a
 * JS-driven motion so prerendered HTML arrives already in its final state when
 * motion is reduced (see the global prefers-reduced-motion rule in index.css).
 */
export function Rise({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode
  delay?: number
  className?: string
}) {
  return (
    <div
      className={`rise ${className ?? ''}`}
      style={{ animationDelay: `${delay}s` }}
    >
      {children}
    </div>
  )
}
