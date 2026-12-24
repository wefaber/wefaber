/**
 * Writes the brand files from the live identity: the wordmark is Special Gothic at the weight and
 * width the site sets it in, outlined, and the colours are read from home.css.
 *
 * Run with: bun run assets
 *
 * Everything under /public that this script writes is generated: edit this file, not those.
 */
import { mkdir, writeFile } from 'node:fs/promises'
import { readFileSync } from 'node:fs'
import * as fontkit from 'fontkit'
import sharp from 'sharp'
import { site } from '../src/config/site.ts'
import { copy } from '../src/content/copy.ts'
import { readTokens } from './read-tokens.ts'

const FONT =
  'node_modules/@fontsource-variable/special-gothic/files/special-gothic-latin-standard-normal.woff2'

const { light, dark } = readTokens().home
const cream = light.bg!
const ink = light.text!
const forest = light.node!
const lime = dark.node!

const font = fontkit.create(readFileSync(FONT)) as fontkit.Font

/** `text` as SVG paths on a baseline at 0, with the box its ink covers. */
function outline(text: string, weight: number) {
  const face = font.getVariation({ wght: weight, wdth: 125 })
  const run = face.layout(text)
  let at = 0
  const box = { left: Infinity, right: -Infinity, top: 0, bottom: 0 }
  const paths = run.glyphs.map((glyph, i) => {
    const x = at + run.positions[i]!.xOffset
    at += run.positions[i]!.xAdvance
    const d = glyph.path.toSVG()
    if (d) {
      const { minX, maxX, minY, maxY } = glyph.path.bbox
      box.left = Math.min(box.left, x + minX)
      box.right = Math.max(box.right, x + maxX)
      box.top = Math.max(box.top, maxY)
      box.bottom = Math.min(box.bottom, minY)
    }
    return d ? `<path transform="translate(${x} 0)" d="${d}"/>` : ''
  })
  return {
    // Fonts count upwards, SVG downwards.
    body: `<g transform="scale(1 -1)">${paths.join('')}</g>`,
    x: box.left,
    y: -box.top,
    width: box.right - box.left,
    height: box.top - box.bottom,
    cap: face.capHeight,
  }
}

const svg = (
  width: number,
  height: number,
  viewBox: string,
  body: string,
): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${Math.round(width)}" height="${Math.round(height)}" viewBox="${viewBox}">${body}</svg>\n`

const word = outline(site.name, 700)

/** The wordmark alone, trimmed to its ink: the clear space is a rule, not padding. */
function wordmark(colour: string, width = 2400) {
  return svg(
    width,
    (width * word.height) / word.width,
    `${word.x} ${word.y} ${word.width} ${word.height}`,
    `<g fill="${colour}">${word.body}</g>`,
  )
}

/** The square symbol: the two capitals on the brand's green. */
function mark(size: number) {
  const letters = outline('WF', 700)
  const side = letters.width / 0.72
  const x = letters.x - (side - letters.width) / 2
  const y = letters.y - (side - letters.height) / 2
  return svg(
    size,
    size,
    `${x} ${y} ${side} ${side}`,
    `<rect x="${x}" y="${y}" width="${side}" height="${side}" fill="${forest}"/><g fill="${cream}">${letters.body}</g>`,
  )
}

/** The wordmark with one cap height free on every side, the four squares measuring it. */
function clearSpace() {
  const c = word.cap
  const x = word.x - c
  const y = word.y - c
  const width = word.width + c * 2
  const height = word.height + c * 2
  const square = (sx: number, sy: number) =>
    `<rect x="${sx}" y="${sy}" width="${c}" height="${c}" fill="${lime}" opacity="0.55"/>`
  const middleX = word.x + (word.width - c) / 2
  const middleY = word.y + (word.height - c) / 2
  return svg(
    1600,
    (1600 * height) / width,
    `${x} ${y} ${width} ${height}`,
    `<rect x="${x}" y="${y}" width="${width}" height="${height}" fill="${cream}"/>` +
      square(middleX, y) +
      square(middleX, word.y + word.height) +
      square(x, middleY) +
      square(word.x + word.width, middleY) +
      `<rect x="${word.x}" y="${word.y}" width="${word.width}" height="${word.height}" fill="none" stroke="${forest}" stroke-width="6" stroke-dasharray="24 18"/>` +
      `<g fill="${ink}">${word.body}</g>`,
  )
}

/** The link preview: the home's first screen, wordmark over slogan. */
function openGraph() {
  const width = site.ogImageWidth
  const height = site.ogImageHeight
  const slogan = outline(copy.en.home.slogan.join(' '), 400)
  const place = (o: typeof word, w: number, top: number) =>
    `<g transform="translate(${(width - w) / 2} ${top}) scale(${w / o.width}) translate(${-o.x} ${-o.y})">${o.body}</g>`
  return svg(
    width,
    height,
    `0 0 ${width} ${height}`,
    `<rect width="${width}" height="${height}" fill="${cream}"/><g fill="${ink}">${place(word, 760, 210)}${place(slogan, 760, 420)}</g>`,
  )
}

async function png(source: string, out: string) {
  await sharp(Buffer.from(source))
    .png({ compressionLevel: 9, palette: true })
    .toFile(out)
  console.log(out)
}

async function main(): Promise<void> {
  await mkdir('public/brand', { recursive: true })

  for (const [name, colour] of [
    ['ink', ink],
    ['cream', cream],
    ['lime', lime],
  ] as const) {
    const source = wordmark(colour)
    await writeFile(`public/brand/wefaber-wordmark-${name}.svg`, source)
    await png(source, `public/brand/wefaber-wordmark-${name}.png`)
  }
  await writeFile('public/brand/wefaber-mark.svg', mark(512))
  await writeFile('public/brand/wefaber-clear-space.svg', clearSpace())

  await png(openGraph(), 'public/og-image.png')

  // Square mark, at the sizes browsers and mobile actually request.
  for (const [out, size] of [
    ['public/favicon-32.png', 32],
    ['public/apple-touch-icon.png', 180],
    ['public/icon-192.png', 192],
    ['public/favicon.png', 512],
    ['public/logo-mark.png', 128],
  ] as const)
    await png(mark(size), out)

  // Web app manifest: the same two sizes declared in the icon entries, so the
  // declared sizes always match the files `bun run assets` writes.
  const manifest = {
    name: site.name,
    short_name: site.name,
    description: copy.en.footer.tagline,
    start_url: '/',
    display: 'browser',
    background_color: cream,
    theme_color: cream,
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/favicon.png', sizes: '512x512', type: 'image/png' },
    ],
  }
  await writeFile(
    'public/site.webmanifest',
    `${JSON.stringify(manifest, null, 2)}\n`,
    'utf8',
  )
  console.log('public/site.webmanifest')
}

await main()
