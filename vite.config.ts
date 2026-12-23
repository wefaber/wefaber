import { writeFile } from 'node:fs/promises'
import { defineConfig, type Plugin } from 'vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import tailwindcss from '@tailwindcss/vite'
import { site, absoluteUrl } from './src/config/site.ts'
import { copy } from './src/content/copy.ts'
import { readTokens } from './scripts/read-tokens.ts'

const en = copy.en

/** Values injected into index.html's %TOKENS%. */
const tokens: Record<string, string> = {
  SITE_URL: site.url,
  SITE_NAME: site.name,
  SITE_EMAIL: site.email,
  THEME_COLOR: site.themeColor,
  META_TITLE: en.meta.title,
  META_DESCRIPTION: en.meta.description,
  OG_LOCALE: en.meta.ogLocale,
  OG_LOCALE_ALT: copy.es.meta.ogLocale,
  OG_IMAGE: absoluteUrl(site.ogImage),
  OG_IMAGE_TYPE: site.ogImageType,
  OG_IMAGE_WIDTH: String(site.ogImageWidth),
  OG_IMAGE_HEIGHT: String(site.ogImageHeight),
  OG_IMAGE_ALT: `${site.name} — ${en.hero.headline}`,
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

/**
 * Keeps index.html and robots.txt derived from src/config/site.ts so the domain
 * only ever has to be changed in one place. sitemap.xml is written by
 * scripts/prerender.ts, which knows every route.
 */
function seoHtml(): Plugin {
  return {
    name: 'wefaber-seo-html',
    transformIndexHtml(html) {
      return html.replace(/%([A-Z_]+)%/g, (match, key: string) =>
        key in tokens ? escapeHtml(tokens[key]) : match,
      )
    },
    async closeBundle() {
      // The named groups are declarative: they make the policy explicit per
      // crawler, so it survives if the wildcard rule is ever tightened.
      const crawlers = [
        'GPTBot',
        'OAI-SearchBot',
        'ChatGPT-User',
        'ClaudeBot',
        'Claude-SearchBot',
        'Claude-User',
        'PerplexityBot',
        'Perplexity-User',
        'Google-Extended',
        'Applebot',
        'Applebot-Extended',
        'CCBot',
      ]
      const crawlerGroups = crawlers
        .map((agent) => `User-agent: ${agent}\nAllow: /`)
        .join('\n\n')
      const robots = `# Everything is public and meant to be found, by search engines
# and by AI answer engines. The wildcard group covers the rest.
User-agent: *
Allow: /

${crawlerGroups}

Sitemap: ${site.url}/sitemap.xml
`
      await writeFile('dist/robots.txt', robots, 'utf8')
    },
  }
}

/** `virtual:tokens`: the CSS tokens /design prints. A CSS edit needs a dev restart. */
function cssTokens(): Plugin {
  return {
    name: 'wefaber-tokens',
    resolveId: (id) => (id === 'virtual:tokens' ? '\0virtual:tokens' : null),
    load: (id) =>
      id === '\0virtual:tokens'
        ? `export default ${JSON.stringify(readTokens())}`
        : null,
  }
}

// https://vite.dev/config/
export default defineConfig(async ({ command, isPreview }) => ({
  plugins: [
    // Dev only, and imported here: the package ships TypeScript, which Node cannot load, and the
    // build runs on Node. Hence `bunx --bun vite` in the dev script.
    command === 'serve' &&
      !isPreview &&
      (await import('@wefaber/annotate')).annotate(),
    react(),
    babel({ presets: [reactCompilerPreset()] }),
    tailwindcss(),
    seoHtml(),
    cssTokens(),
  ],
  build: {
    target: 'es2022',
  },
}))
