/**
 * Ether on its section: the soft orb with eyes (variant mesh). It looks at the pointer, can be
 * dragged and thrown inside its stage, and gets dizzy when shaken. A click changes its mood.
 */
import {
  useEffect,
  useRef,
  useSyncExternalStore,
  type PointerEvent,
} from 'react'
import { EtherStage } from '@wefaber/orb'
import {
  dragMesh,
  grabMesh,
  meshSmootherOf,
  releaseMesh,
} from '@wefaber/orb/mesh'
import {
  applyCommand,
  lookAt,
  useEther,
  type EtherCommand,
} from '@wefaber/orb/rig'
import { isFrozen, watchFreeze } from './freeze'

const MOODS = ['happy', 'curious', 'mischievous', 'neutral'] as const

export default function EtherFigure({
  size,
  label,
}: {
  size: number
  label: string
}) {
  const ether = useEther({ seed: 1 })
  const frozen = useSyncExternalStore(watchFreeze, isFrozen, () => false)
  const stage = useRef<HTMLDivElement>(null)
  const next = useRef(0)
  const drag = useRef<{ x: number; y: number; moved: boolean } | null>(null)
  const dragged = useRef(false)
  const width = Math.min(size * 3, window.innerWidth * 0.8)
  const height = size * 2.2

  useEffect(() => {
    function look(e: globalThis.PointerEvent) {
      if (isFrozen()) return
      const box = stage.current!.getBoundingClientRect()
      lookAt(ether, {
        x: (e.clientX - box.left) / box.width,
        y: (e.clientY - box.top) / box.height,
      })
    }
    window.addEventListener('pointermove', look, { passive: true })
    return () => window.removeEventListener('pointermove', look)
  }, [ether])

  function point(e: PointerEvent) {
    const box = stage.current!.getBoundingClientRect()
    return { x: e.clientX - box.left, y: e.clientY - box.top }
  }

  /** The body keeps the offset it had from the pointer when grabbed. */
  function grab(e: PointerEvent<HTMLButtonElement>) {
    if (e.button !== 0) return
    const s = meshSmootherOf(ether)
    const p = point(e)
    const { x, y } = s.body.ready ? s.body : p
    drag.current = { x: x - p.x, y: y - p.y, moved: false }
    dragged.current = false
    grabMesh(s, x, y, performance.now() / 1000)
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  function move(e: PointerEvent) {
    if (!drag.current) return
    const p = point(e)
    const s = meshSmootherOf(ether)
    const x = p.x + drag.current.x
    const y = p.y + drag.current.y
    if (Math.hypot(x - s.body.pointerX, y - s.body.pointerY) > 3)
      dragged.current = true
    dragMesh(s, x, y, performance.now() / 1000)
  }

  function release() {
    if (!drag.current) return
    drag.current = null
    releaseMesh(meshSmootherOf(ether))
  }

  function changeMood() {
    // The click that ends a drag is not a tap.
    if (dragged.current) return void (dragged.current = false)
    const mood = MOODS[next.current++ % MOODS.length]!
    const commands: EtherCommand[] = [
      { type: 'mood', mood },
      { type: 'react', reaction: 'hop' },
    ]
    for (const command of commands) applyCommand(ether, command)
  }

  return (
    <div ref={stage} className="mh-ether__stage">
      <EtherStage
        variant="mesh"
        meshPalette="ether"
        paused={frozen}
        ether={ether}
        size={size}
        width={width}
        height={height}
      />
      <button
        type="button"
        className="mh-ether__button"
        style={{ width: size, height: size }}
        onPointerDown={grab}
        onPointerMove={move}
        onPointerUp={release}
        onPointerCancel={release}
        onClick={changeMood}
        aria-label={label}
      />
    </div>
  )
}
