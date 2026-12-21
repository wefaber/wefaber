import { useEffect, useRef } from 'react'
import {
  mountHive,
  type AnimId,
  type HiveHandle,
  type Lattice,
} from '../../hive'

interface HiveStripProps {
  lattice: Lattice
  anim: AnimId
  seed: number
  className?: string
}

/**
 * A hive strip laid over the cream page (transparent ground, light palette, orb cells). It
 * renders only while it intersects the viewport: IntersectionObserver pauses the hive clock
 * off-screen. Reduced motion paints one still frame (handled by mountHive). If WebGL2 is not
 * available the strip simply draws nothing; the page around it stays intact.
 */
export function HiveStrip({
  lattice,
  anim,
  seed,
  className = '',
}: HiveStripProps) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const slotRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const wrap = wrapRef.current
    const slot = slotRef.current
    if (!wrap || !slot) return
    let hive: HiveHandle
    try {
      hive = mountHive(slot, {
        anim,
        variant: 'light',
        shape: 'circle',
        links: 'random',
        ground: false,
        lattice,
        seed,
      })
    } catch {
      return
    }
    hive.setPaused(true) // starts frozen; the observer below wakes it on screen
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) hive?.setPaused(!entry.isIntersecting)
      },
      { threshold: 0.02, rootMargin: '60px' },
    )
    observer.observe(wrap)
    return () => {
      observer.disconnect()
      hive?.destroy()
    }
  }, [lattice, anim, seed])

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
    >
      <div ref={slotRef} className="w-full" />
    </div>
  )
}
