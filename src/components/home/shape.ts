/**
 * The intro, drawn as one SDF surface in WebGL2: the morphing bar, the orbs and their links,
 * fused with a smooth union (as Hive does). It goes from the wordmark alone to the product panel.
 */
import { clamp, lerp, phase } from './math'

export const INTRO_END = 7000

export interface Layout {
  readonly w: number
  readonly h: number
  readonly portrait: boolean
  /** Scale against the 1920 x 1080 board, per axis and uniform. */
  readonly kx: number
  readonly ky: number
  readonly k: number
  readonly header: number
  readonly orb: number
  readonly band: number
  readonly circle: number
  readonly px: number
  readonly panelTop: number
  /** The footer's own height. */
  readonly foot: number
  readonly dpr: number
}

type Point = readonly [number, number]

/** Orb centres taken from the design board (1920 x 1080); the central bar is y 437..643. */
const ORBS: readonly Point[] = [
  [110, 112],
  [366, 148],
  [371, 325],
  [602, 277],
  [747, 114],
  [927, 248],
  [1008, 72],
  [1196, 303],
  [1352, 132],
  [1681, 107],
  [1597, 325],
  [447, 812],
  [706, 897],
  [942, 778],
  [1163, 947],
  [1307, 734],
  [1560, 916],
  [1682, 752],
]

const MAX_LINKS = 40

interface Link {
  /** Orb index, or -1 for the central bar. */
  readonly from: number
  readonly to: number
  readonly depth: number
  readonly tree: boolean
}

const toBar = (o: Point) => Math.abs(o[1] - 540) - 102
const dist = (a: Point, b: Point) => Math.hypot(a[0] - b[0], a[1] - b[1])

/** A tree grown from the bar (Prim), so the bar is the source, plus one extra neighbour each. */
function growLinks(): readonly Link[] {
  const links: Link[] = []
  const depths = new Map<number, number>()
  while (depths.size < ORBS.length) {
    let best = { d: Infinity, from: -1, to: -1 }
    ORBS.forEach((o, to) => {
      if (depths.has(to)) return
      if (toBar(o) < best.d) best = { d: toBar(o), from: -1, to }
      for (const from of depths.keys()) {
        const d = dist(o, ORBS[from]!)
        if (d < best.d) best = { d, from, to }
      }
    })
    const depth = best.from < 0 ? 0 : depths.get(best.from)! + 1
    links.push({ from: best.from, to: best.to, depth, tree: true })
    depths.set(best.to, depth)
  }
  ORBS.forEach((o, to) => {
    const linked = (j: number) =>
      links.some(
        (l) => (l.to === to && l.from === j) || (l.to === j && l.from === to),
      )
    let near = { d: 340, from: -1 }
    ORBS.forEach((p, j) => {
      const d = dist(o, p)
      if (j !== to && d < near.d && !linked(j)) near = { d, from: j }
    })
    if (near.from >= 0)
      links.push({ from: near.from, to, depth: 4, tree: false })
  })
  return links.slice(0, MAX_LINKS)
}

const LINKS = growLinks()

const VERTEX = `#version 300 es
void main(){ vec2 p = vec2((gl_VertexID<<1)&2, gl_VertexID&2); gl_Position = vec4(p*2.-1.,0.,1.); }`

const FRAGMENT = `#version 300 es
precision highp float;
uniform vec2 uRes; uniform float uDpr, uK, uR, uBoxOn; uniform vec4 uBox; uniform vec3 uColor;
uniform vec3 uNode[${ORBS.length}]; uniform vec4 uLink[${MAX_LINKS}]; uniform float uW[${MAX_LINKS}]; uniform int uLinks;
out vec4 o;
float smin(float a, float b, float k){ float h = clamp(.5+.5*(b-a)/k,0.,1.); return mix(b,a,h)-k*h*(1.-h); }
float box(vec2 p, vec2 h, float r){ vec2 q = abs(p)-h+r; return length(max(q,0.))+min(max(q.x,q.y),0.)-r; }
float seg(vec2 p, vec2 a, vec2 b){ vec2 pa=p-a, ba=b-a; return length(pa-ba*clamp(dot(pa,ba)/max(dot(ba,ba),.001),0.,1.)); }
void main(){
  vec2 p = vec2(gl_FragCoord.x, uRes.y-gl_FragCoord.y)/uDpr;
  float d = uBoxOn > 0. ? box(p-uBox.xy, uBox.zw, uR) : 1e5;
  for(int i=0;i<uLinks;i++) if(uW[i]>0.) d = smin(d, seg(p,uLink[i].xy,uLink[i].zw)-uW[i], uK);
  for(int i=0;i<${ORBS.length};i++) if(uNode[i].z>0.) d = smin(d, length(p-uNode[i].xy)-uNode[i].z, uK);
  float a = clamp(.5-d*uDpr,0.,1.);
  o = vec4(uColor*a, a);
}`

const UNIFORMS = [
  'uRes',
  'uDpr',
  'uK',
  'uR',
  'uBoxOn',
  'uBox',
  'uColor',
  'uNode',
  'uLink',
  'uW',
  'uLinks',
] as const

type Uniforms = Record<(typeof UNIFORMS)[number], WebGLUniformLocation | null>

function compile(gl: WebGL2RenderingContext): Uniforms {
  const program = gl.createProgram()
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ] as const) {
    const shader = gl.createShader(type)!
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS))
      console.error(gl.getShaderInfoLog(shader))
    gl.attachShader(program, shader)
  }
  gl.linkProgram(program)
  gl.useProgram(program)
  return Object.fromEntries(
    UNIFORMS.map((n) => [n, gl.getUniformLocation(program, n)]),
  ) as Uniforms
}

/** The central bar: full-width band, squeezed into an orb, grown, then opened as the panel. */
function box(t: number, m: Layout) {
  const bandIn = phase(t, 900, 1600)
  const squeeze = phase(t, 3400, 4000)
  const grow = phase(t, 4000, 5200)
  const open = phase(t, 5900, INTRO_END)
  let hw = lerp(m.w * 0.6, m.band, squeeze)
  let hh = m.band * bandIn
  let r = lerp(0, m.band, squeeze)
  hw = lerp(hw, m.circle, grow)
  hh = lerp(hh, m.circle, grow)
  r = lerp(r, m.circle, grow)
  const tall = m.h * 1.2 - m.panelTop
  hw = lerp(hw, m.w / 2 - m.px, open)
  hh = lerp(hh, tall / 2, open)
  r = lerp(r, 115 * m.k * (m.portrait ? 0.5 : 1), open)
  const y = lerp(m.h / 2, m.panelTop + tall / 2, open)
  return { on: bandIn > 0, y, hw, hh, r: Math.min(r, hw, hh) }
}

/** Positions and radii of the orbs and links at time t, as the shader's arrays. */
function network(t: number, m: Layout) {
  const centre: Point = [m.w / 2, m.h / 2]
  const merge = ORBS.map((o, i) =>
    phase(
      t,
      3700 + (dist(o, [960, 540]) / 1000) * 500 + (i % 3) * 60,
      4900 + (i % 3) * 90,
    ),
  )
  const at = (i: number): Point => {
    const o = ORBS[i]!
    const g = merge[i]!
    return [lerp(o[0] * m.kx, centre[0], g), lerp(o[1] * m.ky, centre[1], g)]
  }
  const grown = LINKS.map((l) =>
    phase(t, 1600 + l.depth * 280, 2200 + l.depth * 280),
  )
  const nodes = new Float32Array(ORBS.length * 3)
  ORBS.forEach((_, i) => {
    const link = LINKS.findIndex((l) => l.tree && l.to === i)
    const born = clamp((grown[link]! - 0.7) / 0.3)
    const radius = merge[i]! >= 1 ? 0 : m.orb * born * lerp(1, 0.55, merge[i]!)
    nodes.set([...at(i), radius], i * 3)
  })
  const links = new Float32Array(MAX_LINKS * 4)
  const widths = new Float32Array(MAX_LINKS)
  const thin = 1 - phase(t, 4300, 4900)
  LINKS.forEach((l, n) => {
    const [bx, by] = at(l.to)
    const a: Point =
      l.from < 0
        ? [bx, centre[1] + Math.sign(by - centre[1]) * m.band * 0.6]
        : at(l.from)
    const g = grown[n]!
    links.set([a[0], a[1], lerp(a[0], bx, g), lerp(a[1], by, g)], n * 4)
    widths[n] = g > 0 ? m.orb * 0.2 * thin : 0
  })
  return { nodes, links, widths }
}

/** Returns a draw function for the canvas, or a no-op where WebGL2 is missing. */
export function createShape(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext('webgl2', { premultipliedAlpha: true })
  if (!gl) return () => {}
  const u = compile(gl)
  return (t: number, m: Layout, color: readonly [number, number, number]) => {
    const bar = box(t, m)
    const { nodes, links, widths } = network(t, m)
    gl.viewport(0, 0, canvas.width, canvas.height)
    gl.uniform2f(u.uRes, canvas.width, canvas.height)
    gl.uniform1f(u.uDpr, m.dpr)
    gl.uniform1f(u.uK, Math.max(8, m.orb * 0.45))
    gl.uniform1f(u.uBoxOn, bar.on ? 1 : 0)
    gl.uniform4f(u.uBox, m.w / 2, bar.y, bar.hw, bar.hh)
    gl.uniform1f(u.uR, bar.r)
    gl.uniform3f(u.uColor, ...color)
    gl.uniform3fv(u.uNode, nodes)
    gl.uniform4fv(u.uLink, links)
    gl.uniform1fv(u.uW, widths)
    gl.uniform1i(u.uLinks, LINKS.length)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
  }
}
