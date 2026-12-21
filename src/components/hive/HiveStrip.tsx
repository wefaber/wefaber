import { useCallback, useEffect, useRef, useState } from 'react'
import {
  mountHive,
  type AnimId,
  type HiveHandle,
  type Lattice,
} from '../../hive'

const PHONE = '(max-width: 639px)'

interface HiveStripProps {
  /** Lattice on tablet and desktop (640px and up). */
  lattice: Lattice
  /** Taller lattice on a phone; falls back to `lattice` when not given. */
  phoneLattice?: Lattice
  anim: AnimId
  seed: number
  className?: string
  /** Accessible name of the pause control (localized). */
  pauseLabel?: string
  /** Label while paused (localized). */
  playLabel?: string
}

function usePhoneLattice(): boolean {
  const [phone, setPhone] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(PHONE).matches,
  )
  useEffect(() => {
    const mq = window.matchMedia(PHONE)
    const onChange = () => setPhone(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])
  return phone
}

/**
 * A hive strip laid over the cream page (transparent ground, light palette, orb cells). It
 * renders only while it intersects the viewport: IntersectionObserver pauses the hive clock
 * off-screen. The first frame is painted straight away, so a strip at rest is never an empty
 * canvas. Reduced motion paints one still frame (handled by mountHive). Every moving strip
 * carries its own pause control (WCAG 2.2.2). If WebGL2 is not available the strip simply draws
 * nothing; the page around it stays intact.
 */
export function HiveStrip({
  lattice,
  phoneLattice,
  anim,
  seed,
  className = '',
  pauseLabel = 'Pause animation',
  playLabel = 'Play animation',
}: HiveStripProps) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const slotRef = useRef<HTMLDivElement>(null)
  const hiveRef = useRef<HiveHandle | null>(null)
  const visibleRef = useRef(false)
  const [paused, setPaused] = useState(false)
  const [failed, setFailed] = useState(false)
  const phone = usePhoneLattice()
  const active = phone && phoneLattice ? phoneLattice : lattice

  const sync = useCallback(() => {
    hiveRef.current?.setPaused(!visibleRef.current || paused)
  }, [paused])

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
        lattice: active,
        seed,
      })
    } catch {
      setFailed(true)
      return
    }
    hiveRef.current = hive
    hive.setPaused(!visibleRef.current || paused)
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visibleRef.current = entry.isIntersecting
          hive.setPaused(!entry.isIntersecting || paused)
        }
      },
      { threshold: 0.02, rootMargin: '60px' },
    )
    observer.observe(wrap)
    return () => {
      observer.disconnect()
      hiveRef.current = null
      hive.destroy()
    }
    // `paused` is read through the latest closure at mount; changes go through sync below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, anim, seed])

  useEffect(() => {
    sync()
  }, [sync])

  return (
    <div ref={wrapRef} className={`hive-strip ${className}`}>
      <div ref={slotRef} className="hive-strip__slot" aria-hidden="true" />
      {!failed && (
        <button
          type="button"
          className="loop-pause"
          aria-label={paused ? playLabel : pauseLabel}
          aria-pressed={paused}
          onClick={() => setPaused((v) => !v)}
        >
          {paused ? (
            <svg viewBox="0 0 14 14" aria-hidden="true">
              <path d="M4 2.2v9.6L11.6 7z" />
            </svg>
          ) : (
            <svg viewBox="0 0 14 14" aria-hidden="true">
              <rect x="3" y="2.2" width="3" height="9.6" rx="0.6" />
              <rect x="8" y="2.2" width="3" height="9.6" rx="0.6" />
            </svg>
          )}
        </button>
      )}
    </div>
  )
}
