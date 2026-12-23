/**
 * The intro's net: a random triangulated mesh that unfolds from the central bar and is then drawn
 * into the centre. Lines and faint facets in one colour that deepens towards the vertices, with a
 * slight colour fringe like a lens's. Laid out anew on each visit.
 */
import { clamp, lerp, phase } from './math'
import { link, type Layout, type Rgb } from './shape'

/** How far the soft light reaches beyond a line. */
const GLOW = 7

const VERTEX = `#version 300 es
layout(location=0) in vec2 aPos; layout(location=1) in vec3 aData; layout(location=2) in vec4 aLine;
uniform vec2 uSize; uniform float uFringe; out vec3 vData; out vec4 vLine; out float vShift;
void main(){
  vData = aData; vLine = aLine;
  // The fringe grows away from the centre of the view, across the line.
  vShift = dot(aPos/uSize*2.-1., aLine.zw) * uFringe;
  gl_Position = vec4(aPos/uSize*vec2(2.,-2.)+vec2(-1.,1.),0.,1.);
}`

/**
 * aData: distance across the line in CSS px, its half width and its opacity. aLine: distance along
 * it, its length and its normal; for a facet, the barycentric corner.
 */
const FRAGMENT = `#version 300 es
precision highp float;
uniform float uDpr; uniform vec3 uColor; in vec3 vData; in vec4 vLine; in float vShift; out vec4 o;
float cover(float d){ return clamp((vData.y - d)*uDpr + .5, 0., 1.); }
void main(){
  if (vData.y > 100.) {
    float corner = pow(max(max(vLine.x, vLine.y), vLine.z), 4.);
    float a = vData.z * (1. + 1.5*corner);
    o = vec4(uColor*a, a);
    return;
  }
  // 1 at a vertex, fading along the line: the colour gathers there, without drawing a point.
  float near = exp(-max(min(vLine.x, vLine.y - vLine.x), 0.)/26.);
  float strength = min(vData.z * (.65 + 1.1*near), 1.);
  // Distance to the segment, so both ends and the halo are round: a flat end leaves a notch.
  float past = max(max(-vLine.x, vLine.x - vLine.y), 0.);
  float d = length(vec2(vData.x, past));
  float line = cover(d);
  float halo = exp(-d/2.5) * max(1. - d/${GLOW}., 0.);
  float a = (line + (.12 + .2*near)*halo) * strength;
  a = min(a, 1.);
  float warm = max(cover(length(vec2(vData.x - vShift, past))) - line, 0.) * strength * .5;
  float cool = max(cover(length(vec2(vData.x + vShift, past))) - line, 0.) * strength * .5;
  o = vec4(uColor*a + vec3(1., .42, .25)*warm + vec3(.15, .75, 1.)*cool, min(a + warm + cool, 1.));
}`

function topology(cols: number, rows: number) {
  const id = (c: number, r: number) => r * cols + c
  const points = Array.from({ length: cols * rows }, (_, i) => ({
    // A grid, each point thrown well off its place, a little past the edges of the screen.
    u: ((i % cols) + (Math.random() - 0.5) * 0.85) / (cols - 1),
    v: (Math.floor(i / cols) + (Math.random() - 0.5) * 0.85) / (rows - 1),
    late: Math.random() * 250,
  }))
  const edges: [number, number, number][] = []
  const facets: [number, number, number, number][] = []
  const edge = (a: number, b: number) =>
    edges.push([a, b, 0.25 + Math.random() * 0.45])
  const facet = (a: number, b: number, c: number) =>
    facets.push([a, b, c, Math.random() ** 3 * 0.14])
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++) {
      if (c < cols - 1) edge(id(c, r), id(c + 1, r))
      if (r < rows - 1) edge(id(c, r), id(c, r + 1))
      if (c === cols - 1 || r === rows - 1) continue
      const [a, b, d, e] = [
        id(c, r),
        id(c + 1, r),
        id(c, r + 1),
        id(c + 1, r + 1),
      ]
      // Either diagonal, which is what keeps the grid from showing.
      if (Math.random() < 0.5) {
        edge(a, e)
        facet(a, b, e)
        facet(a, e, d)
      } else {
        edge(b, d)
        facet(a, b, d)
        facet(b, e, d)
      }
    }
  return { points, edges, facets }
}

export function createMesh(gl: WebGL2RenderingContext) {
  const program = link(gl, FRAGMENT, VERTEX)
  const at = (name: string) => gl.getUniformLocation(program, name)
  const uSize = at('uSize')
  const uDpr = at('uDpr')
  const uColor = at('uColor')
  const uFringe = at('uFringe')
  const vao = gl.createVertexArray()
  gl.bindVertexArray(vao)
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.enableVertexAttribArray(0)
  gl.enableVertexAttribArray(1)
  gl.enableVertexAttribArray(2)
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 36, 0)
  gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 36, 8)
  gl.vertexAttribPointer(2, 4, gl.FLOAT, false, 36, 20)
  gl.bindVertexArray(null)
  const wide = topology(9, 6)
  const tall = topology(5, 9)

  return (t: number, m: Layout, color: Rgb) => {
    const thin = 1 - phase(t, 4300, 4900)
    if (thin === 0) return
    const mesh = m.portrait ? tall : wide
    const cx = m.w / 2
    const cy = m.h / 2
    const sway = Math.min(m.w, m.h) * 0.012

    // Each point leaves the bar in turn, drifts, and is then taken into the centre.
    const points = mesh.points.map((p, i) => {
      const x = p.u * m.w
      const y = p.v * m.h
      const born = 800 + Math.abs(p.v - 0.5) * 1400 + p.late
      const out = phase(t, born, born + 800)
      const away = Math.hypot(p.u - 0.5, p.v - 0.5)
      const merge = phase(t, 3700 + away * 600, 4900)
      const px = x + Math.sin(t * 0.0013 + i * 1.7) * sway
      const py = lerp(cy, y, out) + Math.cos(t * 0.0011 + i * 2.3) * sway * out
      return {
        x: lerp(px, cx, merge),
        y: lerp(py, cy, merge),
        out,
        born,
        merge,
      }
    })

    const data: number[] = []
    const facetsIn = thin * phase(t, 1700, 2900)
    for (const [a, b, c, alpha] of mesh.facets)
      for (const [n, i] of [a, b, c].entries()) {
        const { x, y } = points[i]!
        data.push(x, y, 0, 1000, alpha * facetsIn)
        data.push(+(n === 0), +(n === 1), +(n === 2), 0)
      }

    for (const [a, b, alpha] of mesh.edges) {
      const [from, to] =
        points[a]!.born < points[b]!.born
          ? [points[a]!, points[b]!]
          : [points[b]!, points[a]!]
      // Drawn from the older end towards the younger one.
      const g = phase(t, to.born, to.born + 600)
      if (g === 0) continue
      const x = lerp(from.x, to.x, g)
      const y = lerp(from.y, to.y, g)
      const length = Math.hypot(x - from.x, y - from.y) || 1
      const nx = (-(y - from.y) / length) * GLOW
      const ny = ((x - from.x) / length) * GLOW
      const shade = alpha * thin * clamp(g * 3)
      const corner = (end: 0 | 1, side: number) => {
        const [px, py] = end ? [x, y] : [from.x, from.y]
        // The quad runs GLOW past each end, to hold the round cap.
        const out = end ? 1 : -1
        data.push(
          px + nx * side + ny * out,
          py + ny * side - nx * out,
          GLOW * side,
          0.6,
          shade,
        )
        data.push(end * length + GLOW * out, length, nx / GLOW, ny / GLOW)
      }
      corner(0, -1)
      corner(0, 1)
      corner(1, -1)
      corner(1, -1)
      corner(0, 1)
      corner(1, 1)
    }

    gl.useProgram(program)
    gl.uniform2f(uSize, m.w, m.h)
    gl.uniform1f(uDpr, m.dpr)
    gl.uniform3f(uColor, ...color)
    // How far apart, in CSS px, the two fringes get at the edges of the view.
    gl.uniform1f(uFringe, m.portrait ? 1.5 : 1.1)
    gl.bindVertexArray(vao)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STREAM_DRAW)
    gl.drawArrays(gl.TRIANGLES, 0, data.length / 9)
    gl.bindVertexArray(null)
  }
}
