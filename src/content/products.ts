export type ProductStatus = 'live' | 'beta' | 'internal' | 'poc'
export type ProductCategory = 'product' | 'tool'

export interface Product {
  readonly slug: string
  readonly name: string
  readonly url: string
  readonly status: ProductStatus
  readonly category: ProductCategory
  readonly summary: { readonly en: string; readonly es: string }
}

/**
 * Rendering rules (see components/sections/Products.tsx):
 * - slug 'jobit' (category 'product', live or beta): featured block, facts from copy.ts.
 * - category 'product' with status live or beta, other slugs: two-row list.
 * - category 'tool' with status live or beta: compact list.
 * - status 'poc' (and 'internal') never renders.
 *
 * Source: inventory of 2026-12-05 (domain answering 200, deploy workflow, real use).
 * Not listed on purpose: PoCs and projects without a public deploy (VoiceTalk,
 * MyBooks, SearchIt, Libraria, Musik, ArrangeIt, MyPaper, MyVoice, OhMyFiles,
 * Translate, Page2LLM, MyMarkdown), internal or down (WePanel, Tabula), and
 * MindVault/Apolo until its positioning is fixed.
 */
export const products: readonly Product[] = [
  {
    slug: 'jobit',
    name: 'JobIt',
    url: 'https://jobs.wefaber.net',
    status: 'live',
    category: 'product',
    summary: {
      en: 'Job search in Uruguay, aimed at first jobs. No account needed to search.',
      es: 'Búsqueda de empleo en Uruguay, pensada para el primer trabajo. Para buscar no hace falta cuenta.',
    },
  },
  {
    slug: 'learnit',
    name: 'LearnIt',
    url: 'https://learnit.wefaber.net',
    status: 'beta',
    category: 'product',
    summary: {
      en: 'Language learning with exercises generated for your level.',
      es: 'Aprender idiomas con ejercicios generados para tu nivel.',
    },
  },
  {
    slug: 'mychecklist',
    name: 'MyChecklist',
    url: 'https://checklist.wefaber.net',
    status: 'live',
    category: 'product',
    summary: {
      en: 'Markdown task lists linked to a team’s GitHub issues and pull requests.',
      es: 'Listas de tareas en Markdown vinculadas a los issues y pull requests de GitHub de un equipo.',
    },
  },
  {
    slug: 'wegraph',
    name: 'WeGraph',
    url: 'https://graph.wefaber.net',
    status: 'beta',
    category: 'tool',
    summary: {
      en: 'Memory for coding agents over MCP: design system, decisions and recurring errors.',
      es: 'Memoria para agentes de código por MCP: design system, decisiones y errores recurrentes.',
    },
  },
  {
    slug: 'kit',
    name: 'WeFaber Kit',
    url: 'https://kit.wefaber.net',
    status: 'live',
    category: 'tool',
    summary: {
      en: 'Shared design tokens, themes and components for our products.',
      es: 'Tokens de diseño, temas y componentes compartidos por nuestros productos.',
    },
  },
  {
    slug: 'ether',
    name: 'Ether',
    url: 'https://ether.wefaber.net',
    status: 'live',
    category: 'tool',
    summary: {
      en: 'Our operations agent for deploys, servers and CI.',
      es: 'Nuestro agente de operaciones para deploys, servidores y CI.',
    },
  },
  {
    slug: 'cdn',
    name: 'CDN',
    url: 'https://cdn.wefaber.net',
    status: 'live',
    category: 'tool',
    summary: {
      en: 'Asset hosting for our products, with a panel, a CLI and semantic search.',
      es: 'Hosting de assets para nuestros productos, con panel, CLI y búsqueda semántica.',
    },
  },
  {
    slug: 'status',
    name: 'Status',
    url: 'https://status.wefaber.net',
    status: 'live',
    category: 'tool',
    summary: {
      en: 'Public uptime for every WeFaber service.',
      es: 'Disponibilidad pública de cada servicio WeFaber.',
    },
  },
]
