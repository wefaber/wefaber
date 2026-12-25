/**
 * Page transitions with the home intro's system: the mesh and the central bar draw over the
 * current page with the destination's name in the bar, then open onto the new page.
 */
import { useCallback, useEffect, useRef, useState } from 'react'
import { site } from '../config/site'
import { useLanguage } from '../i18n/language-context'
import type { Copy } from '../content/copy'
import { useRouter } from '../router/router-context'
import { resolveRoute } from '../router/routes'
import { readColor } from './home/join'
import { measureLayout } from './home/layout'
import { clamp, lerp, phase } from './home/math'
import { createShape, type Palette } from './home/shape'
import { lockScroll, unlockScroll } from './scroll-lock'
import './PageTransition.css'

interface Leaving {
  readonly href: string
  readonly label: string
  readonly theme: string
}

const ENTER = 680
const EXIT = 460
const END = ENTER + EXIT

const pathOnly = (pathname: string) => pathname.replace(/\/+$/, '') || '/'

function plainClick(event: MouseEvent) {
  return (
    !event.defaultPrevented &&
    event.button === 0 &&
    !event.metaKey &&
    !event.ctrlKey &&
    !event.shiftKey &&
    !event.altKey
  )
}

function linkTarget(event: MouseEvent) {
  if (!plainClick(event)) return null
  const target = event.target
  if (!(target instanceof Element)) return null
  const anchor = target.closest<HTMLAnchorElement>('a[href]')
  if (!anchor || anchor.hasAttribute('download')) return null
  const where = anchor.getAttribute('target')
  if (where && where !== '_self') return null
  const raw = anchor.getAttribute('href')
  if (!raw || raw.startsWith('#')) return null
  let url: URL
  try {
    url = new URL(raw, window.location.href)
  } catch {
    return null
  }
  if (url.origin !== window.location.origin) return null
  if (pathOnly(url.pathname) === pathOnly(window.location.pathname)) return null
  return { anchor, url }
}

/** The name of the page being opened, in the active language. */
function labelFor(url: URL, anchor: HTMLAnchorElement, t: Copy): string {
  const route = resolveRoute(url.pathname)
  if (route && route !== '/') return t.pages[route].eyebrow
  if (url.hash) {
    const text = (anchor.textContent ?? '').replace(/\s+/g, ' ').trim()
    if (text) return text
  }
  return site.name
}

function animate(args: {
  layer: HTMLElement
  canvas: HTMLCanvasElement
  text: HTMLElement
  onNavigate: () => void
  onDone: () => void
}) {
  const { layer, canvas, text, onNavigate, onDone } = args
  const drawShape = createShape(canvas)
  let layout = measureLayout(canvas, 0)
  const palette: Palette = [
    readColor(layer, '--node'),
    readColor(layer, '--on-node'),
  ]
  const place = () => {
    layout = measureLayout(canvas, 0)
    text.style.fontSize = `${Math.round(92 * layout.k)}px`
  }
  place()
  window.addEventListener('resize', place)
  const started = performance.now()
  let navigated = false
  let raf = 0

  function frame(now: number) {
    const elapsed = now - started
    const t =
      elapsed < ENTER
        ? lerp(900, 3000, clamp(elapsed / ENTER))
        : lerp(3000, 5200, clamp((elapsed - ENTER) / EXIT))
    drawShape(t, layout, palette)
    layer.style.opacity = String(
      phase(elapsed, 0, 120) * (1 - phase(elapsed, END - 240, END)),
    )
    text.style.opacity = String(
      phase(elapsed, 160, 340) * (1 - phase(elapsed, ENTER - 60, ENTER + 140)),
    )
    if (!navigated && elapsed >= ENTER) {
      navigated = true
      onNavigate()
    }
    if (elapsed >= END) {
      onDone()
      return
    }
    raf = requestAnimationFrame(frame)
  }

  raf = requestAnimationFrame(frame)
  return () => {
    cancelAnimationFrame(raf)
    window.removeEventListener('resize', place)
  }
}

export function PageTransition() {
  const { t } = useLanguage()
  const { navigate } = useRouter()
  const [leaving, setLeaving] = useState<Leaving | null>(null)
  const active = useRef(false)

  const finish = useCallback(() => {
    active.current = false
    setLeaving(null)
  }, [])

  useEffect(() => {
    function onClick(event: MouseEvent) {
      const target = linkTarget(event)
      if (!target) return
      // Default is ours from here; React handlers still run (links skip it, the menu closes).
      event.preventDefault()
      if (active.current) return
      const { url, anchor } = target
      const href = `${url.pathname}${url.search}${url.hash}`
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        navigate(href)
        return
      }
      const theme =
        document.querySelector<HTMLElement>('.mh')?.dataset.theme ?? 'light'
      active.current = true
      setLeaving({ href, label: labelFor(url, anchor, t), theme })
    }

    window.addEventListener('click', onClick, true)
    return () => window.removeEventListener('click', onClick, true)
  }, [navigate, t])

  if (!leaving) return null
  return <TransitionLayer {...leaving} onDone={finish} />
}

function TransitionLayer({
  href,
  label,
  theme,
  onDone,
}: Leaving & { readonly onDone: () => void }) {
  const { navigate } = useRouter()
  const layer = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const text = useRef<HTMLDivElement>(null)

  useEffect(() => {
    lockScroll()
    const stop = animate({
      layer: layer.current!,
      canvas: canvas.current!,
      text: text.current!,
      onNavigate: () => navigate(href),
      onDone,
    })
    return () => {
      stop()
      unlockScroll()
    }
  }, [href, navigate, onDone])

  return (
    <div
      ref={layer}
      className="mh pt"
      data-theme={theme}
      data-ready=""
      aria-hidden="true"
    >
      <canvas ref={canvas} className="pt-canvas" />
      <div ref={text} className="pt-label">
        {label}
      </div>
    </div>
  )
}
