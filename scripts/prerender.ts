/**
 * Build-time prerender. For every route in src/router/routes.ts it writes a
 * static HTML file (dist/index.html for /, dist/<route>/index.html otherwise)
 * with that route's markup, <title>, meta description, canonical, Open Graph and
 * JSON-LD already in the file. Crawlers that run no JavaScript read the page
 * as it is; the client still mounts with createRoot, which replaces the markup.
 *
 * It also writes dist/sitemap.xml, so the sitemap always lists exactly the routes.
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { createServer } from 'vite'
import { absoluteUrl, site } from '../src/config/site.ts'
import { copy } from '../src/content/copy.ts'
import { ROUTES, canonicalPath, type Route } from '../src/router/routes.ts'
import { buildLlmsFull } from '../src/seo/llms-full.ts'
import { pageMeta, serializeJsonLd, siteGraph } from '../src/seo/meta.ts'

const root = resolve(import.meta.dirname, '..')
const dist = resolve(root, 'dist')
const LANG = 'en' as const // Crawlers get English; the client switches language after mount.

/** Head tags SEO.tsx renders at runtime. Stripped from the markup so they are not duplicated. */
const HEAD_TAG =
  /^(<title[^>]*>[\s\S]*?<\/title>|<meta[^>]*>|<link[^>]*>|<script type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>)/

/** The static English tags index.html ships, which every route replaces with its own. */
const STATIC_SEO_TAG =
  /[ \t]*<(title|meta|link|script)\b[^>]*\bdata-static-seo="true"[^>]*>(?:[\s\S]*?<\/\1>)?\n?/g

function escapeAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

function headTags(route: Route): string {
  const meta = pageMeta(route, LANG)
  const alternate = copy[LANG === 'en' ? 'es' : 'en'].meta.ogLocale
  const ogImage = absoluteUrl(site.ogImage)
  const mark = 'data-static-seo="true"'
  const tags = [
    `<title ${mark}>${escapeAttr(meta.title)}</title>`,
    `<meta ${mark} name="description" content="${escapeAttr(meta.description)}" />`,
    meta.canonical
      ? `<link ${mark} rel="canonical" href="${escapeAttr(meta.canonical)}" />`
      : '',
    `<meta ${mark} name="robots" content="${escapeAttr(meta.robots)}" />`,
    `<meta ${mark} property="og:type" content="website" />`,
    `<meta ${mark} property="og:site_name" content="${escapeAttr(site.name)}" />`,
    `<meta ${mark} property="og:title" content="${escapeAttr(meta.title)}" />`,
    `<meta ${mark} property="og:description" content="${escapeAttr(meta.description)}" />`,
    meta.canonical
      ? `<meta ${mark} property="og:url" content="${escapeAttr(meta.canonical)}" />`
      : '',
    `<meta ${mark} property="og:locale" content="${escapeAttr(copy[LANG].meta.ogLocale)}" />`,
    `<meta ${mark} property="og:locale:alternate" content="${escapeAttr(alternate)}" />`,
    `<meta ${mark} property="og:image" content="${ogImage}" />`,
    `<meta ${mark} property="og:image:type" content="${site.ogImageType}" />`,
    `<meta ${mark} property="og:image:width" content="${site.ogImageWidth}" />`,
    `<meta ${mark} property="og:image:height" content="${site.ogImageHeight}" />`,
    `<meta ${mark} property="og:image:alt" content="${escapeAttr(`${site.name}. ${copy[LANG].hero.headline}`)}" />`,
    `<meta ${mark} name="twitter:card" content="summary_large_image" />`,
    `<meta ${mark} name="twitter:title" content="${escapeAttr(meta.title)}" />`,
    `<meta ${mark} name="twitter:description" content="${escapeAttr(meta.description)}" />`,
    `<meta ${mark} name="twitter:image" content="${ogImage}" />`,
    `<meta ${mark} name="twitter:image:alt" content="${escapeAttr(`${site.name}. ${copy[LANG].hero.headline}`)}" />`,
    `<script ${mark} type="application/ld+json">${serializeJsonLd(siteGraph(LANG))}</script>`,
  ]
  return tags.filter(Boolean).join('\n    ')
}

function outputFor(route: Route): string {
  return route === '/'
    ? resolve(dist, 'index.html')
    : resolve(dist, route.slice(1), 'index.html')
}

const vite = await createServer({
  root,
  server: { middlewareMode: true, hmr: false },
  appType: 'custom',
  logLevel: 'error',
})

try {
  const { render } = (await vite.ssrLoadModule('/src/entry-server.tsx')) as {
    render: (path: Route) => string
  }

  // Read the built template once. Every route starts from the same file.
  const template = await readFile(resolve(dist, 'index.html'), 'utf8')
  if (!template.includes('<div id="root"></div>'))
    throw new Error('empty #root not found in dist/index.html')
  const shell = template.replace(STATIC_SEO_TAG, '')

  for (const route of ROUTES) {
    let body = render(route)

    // React 19 emits the metadata SEO.tsx renders at the start of the output.
    // It is replaced by headTags() above, so drop it from the body.
    for (let m = body.match(HEAD_TAG); m; m = body.match(HEAD_TAG)) {
      body = body.slice(m[0].length)
    }
    if (body.length < 1000)
      throw new Error(`prerender ${route} produced only ${body.length} chars`)
    if (/<title[\s>]/.test(body))
      throw new Error(`prerender ${route} left a <title> in the body`)

    const page = shell
      .replace('<div id="root"></div>', `<div id="root">${body}</div>`)
      .replace('</head>', `    ${headTags(route)}\n  </head>`)

    const file = outputFor(route)
    await mkdir(dirname(file), { recursive: true })
    await writeFile(file, page, 'utf8')
    console.log(
      `prerendered ${route}: ${Math.round(body.length / 1024)} KB -> ${file}`,
    )
  }

  const today = new Date().toISOString().slice(0, 10)
  const urls = ROUTES.map((route) => {
    const priority = route === '/' ? '1.0' : '0.8'
    return `  <url>
    <loc>${absoluteUrl(canonicalPath(route))}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${priority}</priority>
  </url>`
  }).join('\n')
  await writeFile(
    resolve(dist, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`,
    'utf8',
  )
  console.log(`sitemap.xml: ${ROUTES.length} urls`)

  const llmsFull = buildLlmsFull()
  await writeFile(resolve(dist, 'llms-full.txt'), llmsFull, 'utf8')
  console.log(`llms-full.txt: ${llmsFull.length} chars`)
} finally {
  await vite.close()
}
