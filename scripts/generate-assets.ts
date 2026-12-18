/**
 * Derives the web-sized image assets from the master brand art in /brand.
 *
 * Run with: bun run assets
 *
 * /brand holds the originals (multi-thousand-pixel PNGs). Nothing there is
 * served; everything under /public that this script writes is generated, so
 * re-run it after replacing a source file rather than editing /public by hand.
 */
import { writeFile } from 'node:fs/promises'
import sharp from 'sharp'
import { site } from '../src/config/site.ts'
import { copy } from '../src/content/copy.ts'

const SOURCE_OG = 'brand/og-source.png'
const SOURCE_MARK = 'brand/logo-square.png'

async function main(): Promise<void> {
  // Open Graph: the declared og:image:width/height must match the real file, so
  // this is cropped to exactly the dimensions site.ts advertises.
  await sharp(SOURCE_OG)
    .resize(site.ogImageWidth, site.ogImageHeight, {
      fit: 'cover',
      position: 'centre',
    })
    .png({ compressionLevel: 9, palette: true })
    .toFile('public/og-image.png')

  // Square mark, at the sizes browsers and mobile actually request.
  const squares: readonly [string, number][] = [
    ['public/favicon-32.png', 32],
    ['public/apple-touch-icon.png', 180],
    ['public/icon-192.png', 192],
    ['public/favicon.png', 512],
    ['public/logo-mark.png', 128],
  ]

  for (const [out, size] of squares) {
    await sharp(SOURCE_MARK)
      .resize(size, size, { fit: 'cover' })
      .png({ compressionLevel: 9, palette: true })
      .toFile(out)
  }

  for (const [out] of squares) {
    const { width, height, size } = await sharp(out).metadata()
    console.log(
      `${out}  ${width}x${height}  ${Math.round((size ?? 0) / 1024)}KB`,
    )
  }
  const og = await sharp('public/og-image.png').metadata()
  console.log(
    `public/og-image.png  ${og.width}x${og.height}  ${Math.round((og.size ?? 0) / 1024)}KB`,
  )

  // Web app manifest: the same two sizes declared in the icon entries, so the
  // declared sizes always match the files `bun run assets` writes.
  const manifest = {
    name: site.name,
    short_name: site.name,
    description: copy.en.footer.tagline,
    start_url: '/',
    display: 'browser',
    background_color: '#fffadc',
    theme_color: '#fffadc',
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
  console.log('public/site.webmanifest  written')
}

await main()
