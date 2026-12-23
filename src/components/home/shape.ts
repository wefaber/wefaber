/**
 * The intro, drawn in WebGL2: a random mesh (mesh.ts) and over it one SDF surface, the central bar
 * that becomes a circle and then the product panel.
 */
import { lerp, phase } from './math'
import { createMesh } from './mesh'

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
  readonly band: number
  readonly circle: number
  readonly px: number
  readonly panelTop: number
  /** The footer's own height. */
  readonly foot: number
  readonly dpr: number
}

const VERTEX = `#version 300 es
void main(){ vec2 p = vec2((gl_VertexID<<1)&2, gl_VertexID&2); gl_Position = vec4(p*2.-1.,0.,1.); }`

const FRAGMENT = `#version 300 es
precision highp float;
uniform vec2 uRes; uniform float uDpr, uR, uBoxOn; uniform vec4 uBox; uniform vec3 uColor, uInk; uniform float uT, uSkin;
out vec4 o;
float box(vec2 p, vec2 h, float r){ vec2 q = abs(p)-h+r; return length(max(q,0.))+min(max(q.x,q.y),0.)-r; }
void main(){
  vec2 p = vec2(gl_FragCoord.x, uRes.y-gl_FragCoord.y)/uDpr;
  float d = uBoxOn > 0. ? box(p-uBox.xy, uBox.zw, uR) : 1e5;
  float ink = 0.;
  if(uSkin>0.){
    vec2 q = (p-uBox.xy)/max(uBox.z,1.);
    float r = length(q);
    float warp = sin(q.x*4.2+uT*.7)*sin(q.y*3.7-uT*.5)*.16 + sin((q.x+q.y)*6.+uT*.4)*.05;
    float rings = smoothstep(.7, 1., sin((r+warp)*38.-uT*1.6));
    float grain = fract(sin(dot(floor(p), vec2(127.1,311.7)))*43758.5453)-.5;
    ink = max(ink, uSkin*(rings*.22*smoothstep(.35,.8,r) + smoothstep(.45,1.05,r)*.16 + grain*.09));
  }
  float a = clamp(.5-d*uDpr,0.,1.);
  o = vec4(mix(uColor, uInk, clamp(ink,0.,1.))*a, a);
}`

const UNIFORMS = [
  'uRes',
  'uDpr',
  'uR',
  'uBoxOn',
  'uBox',
  'uColor',
  'uInk',
  'uT',
  'uSkin',
] as const

type Uniforms = Record<(typeof UNIFORMS)[number], WebGLUniformLocation | null>

/** Compiles a full-screen fragment shader and makes it the context's program. */
export function link(
  gl: WebGL2RenderingContext,
  fragment: string,
  vertex = VERTEX,
) {
  const program = gl.createProgram()
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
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
  return program
}

function compile(gl: WebGL2RenderingContext): Uniforms {
  const program = link(gl, FRAGMENT)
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

export type Rgb = readonly [number, number, number]
/** The shape's colour and what is drawn on it. */
export type Palette = readonly [Rgb, Rgb]

/** Returns a draw function for the canvas, or a no-op where WebGL2 is missing. */
export function createShape(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext('webgl2', { premultipliedAlpha: true })
  if (!gl) return () => {}
  const u = compile(gl)
  const surface = gl.getParameter(gl.CURRENT_PROGRAM) as WebGLProgram
  const drawMesh = createMesh(gl)
  // Premultiplied colours: the bar goes over the mesh.
  gl.enable(gl.BLEND)
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
  return (t: number, m: Layout, [color, ink]: Palette) => {
    const bar = box(t, m)
    gl.viewport(0, 0, canvas.width, canvas.height)
    gl.clear(gl.COLOR_BUFFER_BIT)
    drawMesh(t, m, color)
    gl.useProgram(surface)
    gl.uniform2f(u.uRes, canvas.width, canvas.height)
    gl.uniform1f(u.uDpr, m.dpr)
    gl.uniform1f(u.uBoxOn, bar.on ? 1 : 0)
    gl.uniform4f(u.uBox, m.w / 2, bar.y, bar.hw, bar.hh)
    gl.uniform1f(u.uR, bar.r)
    gl.uniform3f(u.uColor, ...color)
    gl.uniform3f(u.uInk, ...ink)
    gl.uniform1f(u.uT, t / 1000)
    gl.uniform1f(u.uSkin, phase(t, 4200, 5200) * (1 - phase(t, 5900, 6600)))
    gl.drawArrays(gl.TRIANGLES, 0, 3)
  }
}
