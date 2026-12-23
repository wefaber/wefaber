/**
 * What rides the moving edge of a section: a wave of ASCII glyphs with its colour channels pulled
 * apart, grain, and a split edge line. A 2D canvas over the panel, drawn only while a section opens.
 */

/** The moving edge: where it is, and the paths to paint it. */
export interface Front {
  /** Signed distance in px from the edge. */
  distance(x: number, y: number): number
  /** Traces the edge moved `off` px along its normal. */
  line(ctx: CanvasRenderingContext2D, off: number, back?: boolean): void
}

export const circleFront = (cx: number, cy: number, r: number): Front => ({
  distance: (x, y) => Math.hypot(x - cx, y - cy) - r,
  line(ctx, off, back) {
    ctx.moveTo(cx + Math.max(0, r + off), cy)
    ctx.arc(cx, cy, Math.max(0, r + off), 0, Math.PI * 2, back)
  },
})

export const waveFront = (
  width: number,
  yAt: (x: number) => number,
): Front => ({
  distance: (x, y) => y - yAt(x),
  line(ctx, off, back) {
    const count = Math.ceil(width / 24)
    for (let i = 0; i <= count; i++) {
      const x = (back ? count - i : i) * 24
      if (i === 0 && !back) ctx.moveTo(x, yAt(x) + off)
      else ctx.lineTo(x, yAt(x) + off)
    }
  },
})

const CELL = 16
const REACH = 64
const RAMP = '.:-=+*#%@'
const RED = '#ff2e63'
const CYAN = '#00e1ff'

/** The glyph ramp in one colour, drawn once. */
function atlas(color: string) {
  const sheet = document.createElement('canvas')
  sheet.width = RAMP.length * CELL
  sheet.height = CELL
  const ctx = sheet.getContext('2d')!
  ctx.fillStyle = color
  ctx.font = "700 15px ui-monospace, 'Cascadia Mono', Consolas, monospace"
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  for (let i = 0; i < RAMP.length; i++)
    ctx.fillText(RAMP[i]!, i * CELL + CELL / 2, CELL / 2)
  return sheet
}

function grain(ctx: CanvasRenderingContext2D) {
  const tile = document.createElement('canvas')
  tile.width = tile.height = 128
  const tileCtx = tile.getContext('2d')!
  const image = tileCtx.createImageData(128, 128)
  for (let i = 0; i < image.data.length; i += 4) {
    const v = Math.random() < 0.5 ? 0 : 255
    image.data.set([v, v, v, Math.random() * 90], i)
  }
  tileCtx.putImageData(image, 0, 0)
  return ctx.createPattern(tile, 'repeat')!
}

/** A stable value in 0..1 per cell, so the glyphs do not flicker on their own. */
const hash = (x: number, y: number) => {
  const v = Math.sin(x * 127.1 + y * 311.7) * 43758.5453
  return v - Math.floor(v)
}

export function createFx(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d')
  if (!ctx) return () => {}
  const red = atlas(RED)
  const cyan = atlas(CYAN)
  const inks = { light: atlas('#fffadc'), dark: atlas('#0d0f06') }
  const noise = grain(ctx)
  let dirty = false

  function glyphs(
    front: Front,
    p: number,
    alpha: number,
    ink: 'light' | 'dark',
  ) {
    const split = 2 + 6 * alpha
    for (let row = 0, y = 0; y < canvas.height; row++, y += CELL) {
      for (let col = 0, x = 0; x < canvas.width; col++, x += CELL) {
        const d = front.distance(x + CELL / 2, y + CELL / 2)
        if (Math.abs(d) >= REACH) continue
        const ripple = 0.65 + 0.35 * Math.sin(d * 0.11 - p * 18)
        const level =
          (1 - Math.abs(d) / REACH) * ripple + (hash(col, row) - 0.5) * 0.4
        if (level < 0.2) continue
        const from = Math.min(RAMP.length - 1, Math.floor(level * RAMP.length))
        const put = (sheet: HTMLCanvasElement, dx: number) =>
          ctx!.drawImage(
            sheet,
            from * CELL,
            0,
            CELL,
            CELL,
            x + dx,
            y,
            CELL,
            CELL,
          )
        ctx!.globalAlpha = alpha * 0.7
        put(red, -split)
        put(cyan, split)
        ctx!.globalAlpha = alpha * 0.85
        put(inks[ink], 0)
      }
    }
  }

  function edge(front: Front, p: number, alpha: number) {
    ctx!.globalAlpha = alpha * 0.55
    ctx!.beginPath()
    front.line(ctx!, REACH * 0.8)
    front.line(ctx!, -REACH * 0.8, true)
    ctx!.save()
    ctx!.translate((p * 977) % 128, (p * 613) % 128)
    ctx!.fillStyle = noise
    ctx!.fill('evenodd')
    ctx!.restore()
    ctx!.lineWidth = 2
    ctx!.globalAlpha = alpha * 0.8
    for (const [color, off] of [
      [RED, -7 * alpha],
      [CYAN, 7 * alpha],
    ] as const) {
      ctx!.strokeStyle = color
      ctx!.beginPath()
      front.line(ctx!, off)
      ctx!.stroke()
    }
  }

  /** `front` is undefined between transitions, which clears the canvas once. */
  return (
    size: { width: number; height: number },
    front: Front | undefined,
    p = 0,
    ink: 'light' | 'dark' = 'light',
  ) => {
    if (canvas.width !== size.width || canvas.height !== size.height) {
      canvas.width = size.width
      canvas.height = size.height
      canvas.style.width = `${size.width}px`
      canvas.style.height = `${size.height}px`
    } else if (dirty) ctx.clearRect(0, 0, canvas.width, canvas.height)
    dirty = !!front
    if (!front) return
    const alpha = Math.sin(p * Math.PI)
    edge(front, p, alpha)
    glyphs(front, p, alpha, ink)
    ctx.globalAlpha = 1
  }
}
