/**
 * The footer's join with the panel, in one shader pass: two inverted elliptical corners and a fade
 * from the footer's colour into the panel's, dithered so it does not band. One pass means no
 * stacked layers that could leave a line between them.
 */
import { link, type Rgb } from './shape'

const FRAGMENT = `#version 300 es
precision highp float;
uniform vec4 uJoin; uniform float uSoft; uniform vec3 uNode, uBase;
out vec4 o;
void main(){
  float width = uJoin.x, side = uJoin.y, corner = uJoin.z, fade = uJoin.w;
  vec2 p = gl_FragCoord.xy; // up from the footer's top edge
  float x = min(p.x, width - p.x), a = 1.;
  if (x < side) {
    // Outside the ellipse centred above the corner's outer end.
    vec2 r = max(vec2(corner, fade), 1.), q = (vec2(x, p.y) - vec2(side - corner, fade)) / r;
    float len = length(q);
    a = x < side - corner ? 0. : clamp((len - 1.) * len / length(q / r) + .5, 0., 1.);
  }
  float h = p.y / fade, k = smoothstep(0., .7 * uSoft, p.y);
  // Outside the panel the shape carries the panel's colour; over it, only the footer's colour is
  // laid on, so nothing covers the content and the panel's own tints stay.
  vec4 outside = vec4(mix(uNode, uBase, k), 1.) * (1. - smoothstep(.7, 1., h));
  vec4 inside = vec4(uNode, 1.) * (1. - k);
  o = mix(outside, inside, smoothstep(side, side + max(corner * .5, 1.), x)) * a * step(h, 1.);
  float noise = (fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453) - .5) / 255.;
  // No dither on the bottom row: it has to match the footer exactly.
  o.rgb = clamp(o.rgb + noise * k * o.a, 0., o.a);
}`

export interface Join {
  /** In CSS pixels: the panel's side margin, the corner's width and the fade's height. */
  side: number
  corner: number
  fade: number
  /** How high the footer's colour reaches, at most the fade: it stops under the content. */
  soft: number
  /** The tallest the fade gets; the canvas keeps that size so it is not reallocated mid-move. */
  max: number
}

/** A `#rrggbb` custom property as the shader's 0..1 channels. */
export function readColor(el: Element, name: string): [number, number, number] {
  const hex = getComputedStyle(el).getPropertyValue(name).trim()
  const channel = (i: number) => parseInt(hex.slice(i, i + 2), 16) / 255
  return [channel(1), channel(3), channel(5)]
}

/** Returns a draw function for the canvas, or a no-op where WebGL2 is missing. */
export function createJoin(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext('webgl2', { premultipliedAlpha: true })
  if (!gl) return () => {}
  const program = link(gl, FRAGMENT)
  const at = (name: string) => gl.getUniformLocation(program, name)
  const uJoin = at('uJoin')
  const uSoft = at('uSoft')
  const uNode = at('uNode')
  const uBase = at('uBase')
  return (join: Join, width: number, node: Rgb, base: Rgb) => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const w = Math.round(width * dpr)
    const h = Math.round(join.max * dpr)
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w
      canvas.height = h
      canvas.style.height = `${join.max}px`
      gl.viewport(0, 0, w, h)
    }
    gl.uniform4f(
      uJoin,
      w,
      join.side * dpr,
      join.corner * dpr,
      Math.max(1, join.fade * dpr),
    )
    gl.uniform1f(uSoft, Math.max(1, join.soft * dpr))
    gl.uniform3f(uNode, ...node)
    gl.uniform3f(uBase, ...base)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
  }
}
