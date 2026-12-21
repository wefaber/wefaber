// WebGL2 SDF renderer: every node and link is a signed distance field joined with a smooth union
// (smin), the same approach as the WeFaber Orb, so fillets are exact and live uniforms. Each frame
// only uploads a small float texture (nodes, links, signal blobs).
import type { Frame, Params } from './animations/shared'
import type { Lattice } from './lattice'
import type { Colors, ShapeId } from './types'

export const MAX_NODES = 128
export const MAX_LINKS = 256
export const MAX_BLOBS = 256
const VERT = `#version 300 es
void main(){ vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2); gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0); }`

const FRAG = `#version 300 es
precision highp float;
uniform sampler2D uNodes, uLinks, uBlobs;
uniform int uN, uL, uB, uShape;
uniform vec4 uBand;
uniform vec2 uRes;
uniform float uD, uK, uRound;
uniform vec3 uMark, uSignal;
out vec4 o;

// Pointy-top hexagon, ap = apothem (iq's sdHexagon with the axes swapped).
float sdHex(vec2 p, float ap){
  const vec3 k = vec3(-0.866025404, 0.5, 0.577350269);
  p = abs(p.yx);
  p -= 2.0 * min(dot(k.xy, p), 0.0) * k.xy;
  p -= vec2(clamp(p.x, -k.z * ap, k.z * ap), ap);
  return length(p) * sign(p.y);
}
// R = half size as a circumradius, so every shape spans the same cell.
float body(vec2 p, float R){
  if (uShape == 0) return length(p) - R;
  float ap = R * 0.866025;
  if (uShape == 1) return sdHex(p, ap);
  float rc = uRound * ap;
  return sdHex(p, ap - rc) - rc;
}
float sdSeg(vec2 p, vec2 a, vec2 b){
  vec2 pa = p - a, ba = b - a;
  float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-4), 0.0, 1.0);
  return length(pa - ba * h);
}
float smin(float a, float b, float k){
  if (k <= 0.0) return min(a, b);
  float h = max(k - abs(a - b), 0.0) / k;
  return min(a, b) - h * h * k * 0.25;
}

void main(){
  vec2 uv = gl_FragCoord.xy / uRes;
  uv.y = 1.0 - uv.y;
  vec2 p = uBand.xy + uv * uBand.zw;
  float px = uBand.z / uRes.x;

  float shape = 1e5;
  float air = 1e5;
  for (int i = 0; i < ${MAX_NODES}; i++) {
    if (i >= uN) break;
    vec4 a = texelFetch(uNodes, ivec2(i, 0), 0); // x, y, scale, cell
    if (a.z <= 0.001) continue;
    vec2 q = p - a.xy;
    float R = 0.5 * uD * a.z;
    shape = smin(shape, body(q, R), uK);
    int cell = int(a.w + 0.5);
    if (cell == 1) air = min(air, max(body(q, R * 0.68), -body(q, R * 0.44))); // ring + air + core
    else if (cell == 2) air = min(air, body(q, R * 0.75));                     // thin ring
  }
  for (int j = 0; j < ${MAX_LINKS}; j++) {
    if (j >= uL) break;
    vec4 l = texelFetch(uLinks, ivec2(j, 0), 0);
    float w = texelFetch(uLinks, ivec2(j, 1), 0).x;
    if (w <= 0.0) continue;
    shape = smin(shape, sdSeg(p, l.xy, l.zw) - 0.5 * w, uK);
  }
  shape = max(shape, -air);

  float sig = 1e5;
  for (int b = 0; b < ${MAX_BLOBS}; b++) {
    if (b >= uB) break;
    vec4 s = texelFetch(uBlobs, ivec2(b, 0), 0);
    sig = smin(sig, length(p - s.xy) - s.z, uK * 0.6);
  }

  float aMark = clamp(0.5 - shape / px, 0.0, 1.0);
  float aSig = clamp(0.5 - sig / px, 0.0, 1.0);
  float alpha = max(aMark, aSig);
  o = vec4(mix(uMark, uSignal, aSig) * alpha, alpha);
}`

export const hex3 = (h: string) =>
  [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255)

export class Renderer {
  gl: WebGL2RenderingContext
  prog: WebGLProgram
  u: Record<string, WebGLUniformLocation | null> = {}
  tex: Record<'nodes' | 'links' | 'blobs', WebGLTexture>
  bufN = new Float32Array(MAX_NODES * 4)
  bufL = new Float32Array(MAX_LINKS * 2 * 4)
  bufB = new Float32Array(MAX_BLOBS * 4)

  canvas: HTMLCanvasElement
  /** Set when the browser drops the context; the shared holder then builds a fresh renderer. */
  lost = false

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas
    canvas.addEventListener('webglcontextlost', (e) => {
      e.preventDefault()
      this.lost = true
    })
    const gl = canvas.getContext('webgl2', {
      premultipliedAlpha: true,
      antialias: false,
    })
    if (!gl) throw new Error('WebGL2 no disponible')
    this.gl = gl
    const sh = (type: number, src: string) => {
      const s = gl.createShader(type)!
      gl.shaderSource(s, src)
      gl.compileShader(s)
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS))
        throw new Error(gl.getShaderInfoLog(s) ?? 'shader')
      return s
    }
    this.prog = gl.createProgram()!
    gl.attachShader(this.prog, sh(gl.VERTEX_SHADER, VERT))
    gl.attachShader(this.prog, sh(gl.FRAGMENT_SHADER, FRAG))
    gl.linkProgram(this.prog)
    if (!gl.getProgramParameter(this.prog, gl.LINK_STATUS))
      throw new Error(gl.getProgramInfoLog(this.prog) ?? 'link')
    gl.useProgram(this.prog)
    for (const name of [
      'uNodes',
      'uLinks',
      'uBlobs',
      'uN',
      'uL',
      'uB',
      'uShape',
      'uBand',
      'uRes',
      'uD',
      'uK',
      'uRound',
      'uMark',
      'uSignal',
    ])
      this.u[name] = gl.getUniformLocation(this.prog, name)
    const mk = (unit: number, w: number, h: number) => {
      const t = gl.createTexture()!
      gl.activeTexture(gl.TEXTURE0 + unit)
      gl.bindTexture(gl.TEXTURE_2D, t)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST)
      gl.texImage2D(
        gl.TEXTURE_2D,
        0,
        gl.RGBA32F,
        w,
        h,
        0,
        gl.RGBA,
        gl.FLOAT,
        null,
      )
      return t
    }
    this.tex = {
      nodes: mk(0, MAX_NODES, 1),
      links: mk(1, MAX_LINKS, 2),
      blobs: mk(2, MAX_BLOBS, 1),
    }
    gl.uniform1i(this.u.uNodes!, 0)
    gl.uniform1i(this.u.uLinks!, 1)
    gl.uniform1i(this.u.uBlobs!, 2)
  }

  /** The WebGL renderer string (the GPU, or SwiftShader when it is software). */
  gpu(): string {
    const ext = this.gl.getExtension('WEBGL_debug_renderer_info')
    return ext
      ? String(this.gl.getParameter(ext.UNMASKED_RENDERER_WEBGL))
      : String(this.gl.getParameter(this.gl.RENDERER))
  }

  /**
   * Draws `fr` over the lattice's band at an exact pixel `size`. The context is shared by every
   * canvas in the app, so it renders into the bottom-left `size` region of a grow-only drawing
   * buffer (no reallocation when strips of different sizes alternate); `blit` copies that
   * region out into the caller's own 2D canvas.
   */
  render(
    fr: Frame,
    col: Colors,
    shape: number,
    P: Params,
    L: Lattice,
    size: { w: number; h: number },
  ) {
    const { gl, canvas } = this
    const { w, h } = size
    if (w < 1 || h < 1) return
    if (canvas.width < w || canvas.height < h)
      Object.assign(canvas, {
        width: Math.max(canvas.width, w),
        height: Math.max(canvas.height, h),
      })
    gl.viewport(0, 0, w, h)
    gl.enable(gl.SCISSOR_TEST)
    gl.scissor(0, 0, w, h)

    const cellCode = { F: 0, T: 1, R: 2 } as const
    this.bufN.fill(0)
    // Past MAX_NODES the extra nodes simply do not draw (the shader loop stops at uN below);
    // writing them into the fixed buffer would throw and freeze the caller's loop.
    L.nodes
      .slice(0, MAX_NODES)
      .forEach((n, i) =>
        this.bufN.set([n.x, n.y, fr.scale[i]!, cellCode[n.cell]], i * 4),
      )
    const links = fr.links.filter((l) => l.p > 0 && l.w > 0).slice(0, MAX_LINKS)
    this.bufL.fill(0)
    links.forEach((l, j) => {
      const A = L.nodes[l.a]!
      const B = L.nodes[l.b]!
      this.bufL.set(
        [A.x, A.y, A.x + (B.x - A.x) * l.p, A.y + (B.y - A.y) * l.p],
        j * 4,
      )
      this.bufL[(MAX_LINKS + j) * 4] = l.w
    })
    const nb = Math.min(MAX_BLOBS, fr.blobs.length / 3)
    for (let b = 0; b < nb; b++)
      this.bufB.set(
        [fr.blobs[b * 3]!, fr.blobs[b * 3 + 1]!, fr.blobs[b * 3 + 2]!, 0],
        b * 4,
      )

    const up = (
      unit: number,
      t: WebGLTexture,
      wd: number,
      ht: number,
      data: Float32Array,
    ) => {
      gl.activeTexture(gl.TEXTURE0 + unit)
      gl.bindTexture(gl.TEXTURE_2D, t)
      gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, wd, ht, gl.RGBA, gl.FLOAT, data)
    }
    up(0, this.tex.nodes, MAX_NODES, 1, this.bufN)
    up(1, this.tex.links, MAX_LINKS, 2, this.bufL)
    up(2, this.tex.blobs, MAX_BLOBS, 1, this.bufB)

    gl.uniform1i(this.u.uN!, Math.min(L.nodes.length, MAX_NODES))
    gl.uniform1i(this.u.uL!, links.length)
    gl.uniform1i(this.u.uB!, nb)
    gl.uniform1i(this.u.uShape!, shape)
    gl.uniform4f(this.u.uBand!, L.band.x, L.band.y, L.band.w, L.band.h)
    gl.uniform2f(this.u.uRes!, w, h)
    gl.uniform1f(this.u.uD!, L.d)
    gl.uniform1f(this.u.uK!, P.k * L.d)
    gl.uniform1f(this.u.uRound!, P.round)
    gl.uniform3fv(this.u.uMark!, hex3(col.mark))
    gl.uniform3fv(this.u.uSignal!, hex3(col.signal))
    gl.clearColor(0, 0, 0, 0)
    gl.clear(gl.COLOR_BUFFER_BIT)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
  }

  /** Copies the last rendered `w`×`h` region into `ctx` at (dx, dy). Same task as render(). */
  blit(ctx: CanvasRenderingContext2D, w: number, h: number, dx = 0, dy = 0) {
    ctx.drawImage(this.canvas, 0, this.canvas.height - h, w, h, dx, dy, w, h)
  }
}

export const SHAPES: Record<ShapeId, number> = { circle: 0, hex: 1, rhex: 2 }
export const DEFAULT_PARAMS: Params = { k: 0.12, neck: 0.3, round: 0.3 }

/** The WebGL renderer string (the GPU, or SwiftShader when it is software). Throws without WebGL2. */
export function gpuInfo(): string {
  return sharedRenderer().gpu()
}

const SHARED_KEY = '__hiveSharedRenderer'

/**
 * The one WebGL2 context of the whole app. Browsers cap live contexts (Chrome drops the oldest
 * past 16), so every strip, preview and export scene draws through this renderer and copies the
 * result into its own 2D canvas. Kept on globalThis so HMR reloads reuse it instead of leaking
 * a context per edit; rebuilt only if the browser reports it lost.
 */
export function sharedRenderer(): Renderer {
  const g = globalThis as unknown as Record<string, Renderer | undefined>
  const hit = g[SHARED_KEY]
  if (hit && !hit.lost) return hit
  const canvas = document.createElement('canvas')
  canvas.width = 1
  canvas.height = 1
  const fresh = new Renderer(canvas)
  g[SHARED_KEY] = fresh
  return fresh
}
