import { site } from '../config/site.ts'
import { copy } from '../content/copy.ts'
import { products } from '../content/products.ts'
import { techAvoid, techGroups } from '../content/tech.ts'
import { SHELL_ROUTES, canonicalPath } from '../router/routes.ts'

const LISTED_STATUSES = new Set(['live', 'beta'])

/**
 * Plain-text, full reference for AI answer engines, composed only from the
 * site's own content modules. Written to dist/llms-full.txt by
 * scripts/prerender.ts so it stays in sync with the pages.
 */
export function buildLlmsFull(): string {
  const en = copy.en
  const es = copy.es
  const lines: string[] = []

  lines.push('# WeFaber — full site reference', '')
  lines.push(`> ${en.meta.description}`, '')
  lines.push(`Canonical origin: ${site.url}/`)
  lines.push(
    `${en.footer.tagline} This file mirrors the public pages of ${site.name} in plain text: home, values and technology, and links the brand pages.`,
    '',
  )

  lines.push('## About', '', en.hero.headline, '', en.hero.lede, '')
  lines.push(`${en.mission.heading} ${en.mission.body}`, '')
  lines.push(
    `The name: ${en.theName.translation}. ${en.theName.lead} ${en.theName.body}`,
  )
  lines.push(`What we make: ${en.theName.outputs.join(', ')}.`, '')

  lines.push('## Products and tools', '', en.products.intro, '')
  for (const product of products) {
    if (!LISTED_STATUSES.has(product.status)) continue
    lines.push(
      `- **${product.name}** (${product.status}, ${product.category}) — ${product.url}`,
    )
    lines.push(`  - ${product.summary.en}`)
    lines.push(`  - ES: ${product.summary.es}`)
  }
  lines.push('')
  const jobitEn = en.products.jobit.facts
  const jobitEs = es.products.jobit.facts
  lines.push('### JobIt facts', '')
  jobitEn.forEach((fact, index) => {
    lines.push(`- ${fact}`)
    if (jobitEs[index]) lines.push(`  - ES: ${jobitEs[index]}`)
  })
  lines.push('')

  lines.push('## Values', '', en.values.heading, '')
  for (const item of en.values.items) {
    lines.push(`- **${item.title}** — ${item.body}`)
  }
  lines.push('')

  lines.push('## Technology', '', en.pages['/tech'].lede, '')
  for (const group of techGroups) {
    lines.push(`### ${group.title.en}`, '')
    for (const entry of group.entries) {
      lines.push(`- **${entry.name}** — ${entry.why.en}`)
    }
    lines.push('')
  }

  lines.push('## What we avoid, and why', '', en.techPage.avoidIntro, '')
  for (const item of techAvoid) {
    lines.push(`- **${item.name.en}** — ${item.why.en}`)
  }
  lines.push('')

  lines.push('## Pages', '')
  lines.push(`- Home: ${site.url}/`)
  lines.push(`- Values: ${site.url}/values/`)
  lines.push(`- Technology: ${site.url}/tech/`)
  for (const route of SHELL_ROUTES)
    lines.push(
      `- ${en.pages[route].eyebrow}: ${site.url}${canonicalPath(route)}`,
    )
  lines.push(
    'Each page is also available in Spanish from the language switcher.',
    '',
  )

  lines.push('## Contact', '')
  lines.push(`- Email: ${site.email}`)
  lines.push(`- GitHub: ${site.social.github}`)
  lines.push(`- LinkedIn: ${site.social.linkedin}`)
  lines.push('- Founder: Facundo Presa (https://facupresa.com)', '')

  lines.push('## En español', '', '### Misión', '')
  lines.push(`${es.mission.heading} ${es.mission.body}`, '')
  lines.push('### Valores', '', es.values.heading, '')
  for (const item of es.values.items) {
    lines.push(`- **${item.title}** — ${item.body}`)
  }
  lines.push('')
  lines.push('### Productos', '')
  for (const product of products) {
    if (!LISTED_STATUSES.has(product.status)) continue
    lines.push(
      `- **${product.name}** (${es.products.status[product.status as 'live' | 'beta']}) — ${product.url}: ${product.summary.es}`,
    )
  }
  lines.push('')

  return `${lines.join('\n').trimEnd()}\n`
}
