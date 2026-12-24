// Explicit extension: this module is also read by vite.config.ts, which is
// type-checked under nodenext resolution.

import type { ShellRoute } from '../router/routes.ts'
import { brandEn, brandEs, type BrandCopy } from './brand-copy.ts'

export type Language = 'en' | 'es'

export interface Block {
  readonly title: string
  readonly body: string
}

export interface NavLink {
  /** Route path, or a route plus an anchor (`/#products`). */
  readonly href: string
  readonly label: string
}

export interface PageCopy {
  readonly title: string
  readonly description: string
  /** The one kicker a page may carry. Labels the page, not a section. */
  readonly eyebrow: string
  readonly heading: string
  readonly lede: string
}

export interface Copy {
  readonly meta: {
    readonly title: string
    readonly description: string
    readonly ogLocale: string
  }
  readonly nav: {
    readonly label: string
    readonly links: readonly NavLink[]
    readonly contact: string
    readonly switchTo: string
    readonly switchToLabel: string
    readonly skipToContent: string
    readonly menu: string
    readonly close: string
  }
  readonly hero: {
    /** The h1: what is sold and where, 2 to 8 words. */
    readonly headline: string
    readonly lede: string
    readonly ctaPrimary: string
  }
  readonly products: {
    readonly heading: string
    readonly intro: string
    readonly jobit: {
      /** What JobIt does today, one concrete fact per line. */
      readonly facts: readonly string[]
    }
    readonly open: string
    readonly newTab: string
    readonly status: Readonly<Record<'live' | 'beta', string>>
  }
  readonly teaser: {
    readonly values: { readonly cta: string }
  }
  /** The scroll-driven home. */
  readonly home: {
    readonly backers: string
    readonly slogan: readonly string[]
    readonly productsHeading: string
    readonly toolsHeading: string
    readonly toolsIntro: string
    readonly etherHint: string
    readonly shots: Readonly<
      Record<'jobit' | 'learnit' | 'mychecklist', string>
    >
    /** Mission, values, name, investors, contact. */
    readonly tabs: readonly string[]
    readonly aboutLabel: string
    readonly investorsHeading: string
    readonly investorsStudio: string
    readonly investorsCounts: Readonly<Record<'product' | 'tool', string>>
    readonly investorsLead: string
    readonly contactHeading: string
    readonly contactLead: string
    readonly tech: string
    /** Footer columns: products, studio, links. */
    readonly footerGroups: readonly [string, string, string]
    readonly theme: string
    readonly replay: string
    readonly skip: string
  }
  readonly hive: {
    readonly pause: string
    readonly play: string
  }
  readonly theName: {
    readonly translation: string
    readonly lead: string
    readonly body: string
    readonly outputsLabel: string
    readonly outputs: readonly string[]
    /** The wordmark, the verb it derives from, and the stem they share. */
    readonly mark: string
    readonly derived: string
    readonly stem: string
  }
  readonly mission: {
    readonly heading: string
    readonly body: string
  }
  readonly values: {
    readonly heading: string
    readonly items: readonly Block[]
  }
  readonly techPage: {
    readonly avoidHeading: string
    readonly avoidIntro: string
  }
  readonly pages: Readonly<Record<'/values' | '/tech' | ShellRoute, PageCopy>>
  /** Body copy of /design, /press, /investors and /contacto. */
  readonly brand: BrandCopy
  readonly notFound: {
    readonly title: string
    readonly heading: string
    readonly body: string
    readonly cta: string
  }
  readonly contact: {
    readonly heading: string
    readonly body: string
    readonly emailLabel: string
    readonly githubLabel: string
    readonly linkedinLabel: string
  }
  readonly footer: {
    readonly tagline: string
    readonly rights: string
    readonly sitemapLabel: string
    readonly groups: readonly {
      readonly label: string
      readonly links: readonly NavLink[]
    }[]
  }
}

const en: Copy = {
  meta: {
    title: 'WeFaber: software studio in Montevideo',
    // Kept inside the 150-160 character window search engines display.
    description:
      'WeFaber is a software studio in Montevideo. It builds JobIt, LearnIt and MyChecklist; JobIt helps people in Uruguay find a first job without an account.',
    ogLocale: 'en_US',
  },
  nav: {
    label: 'Main navigation',
    links: [
      { href: '/#products', label: 'Products' },
      { href: '/values', label: 'Values' },
      { href: '/tech', label: 'Technology' },
    ],
    contact: 'Contact',
    switchTo: 'ES',
    switchToLabel: 'Cambiar a español',
    skipToContent: 'Skip to content',
    menu: 'Menu',
    close: 'Close',
  },
  hero: {
    headline: 'A software studio in Montevideo.',
    lede: 'We build JobIt, LearnIt and MyChecklist. JobIt helps people in Uruguay find their first job without creating an account.',
    ctaPrimary: 'Open JobIt',
  },
  products: {
    heading: 'Products people use today.',
    intro:
      'Live products and betas, each at its own address. Projects in private testing are not listed.',
    jobit: {
      facts: [
        'Search without creating an account.',
        'Filter by field, location, schedule and entry level.',
        'Includes the calls the State publishes through Uruguay Concursa.',
        'Saved and discarded offers stay in your browser.',
      ],
    },
    open: 'Open',
    newTab: '(opens in a new tab)',
    status: {
      live: 'Live',
      beta: 'Beta',
    },
  },
  teaser: {
    values: { cta: 'Read the values' },
  },
  home: {
    slogan: ['We', 'innovate,', 'imagine', 'and', 'create'],
    productsHeading: 'Our products',
    toolsHeading: 'Tools',
    toolsIntro: 'What we build and use to make the products.',
    etherHint: 'Tap Ether to change its mood',
    shots: {
      jobit: 'JobIt search screen',
      learnit: 'LearnIt front page',
      mychecklist: 'MyChecklist sign-in screen',
    },
    tabs: ['Mission', 'Values', 'The name', 'Investors', 'Contact'],
    aboutLabel: 'About WeFaber',
    investorsHeading: 'Where we are',
    investorsStudio:
      'A software studio in Montevideo, Uruguay. We build our own products and the tools behind them.',
    investorsCounts: { product: 'products online:', tool: 'tools of our own:' },
    investorsLead: 'Investor enquiries:',
    contactHeading: 'Write to us',
    contactLead: 'For a project or a collaboration:',
    tech: 'Technology',
    footerGroups: ['Products', 'Studio', 'Elsewhere'],
    backers: 'With thanks for the support of',
    theme: 'Change theme',
    replay: 'Replay the intro',
    skip: 'Click or scroll to skip the intro',
  },
  hive: {
    pause: 'Pause animation',
    play: 'Play animation',
  },
  theName: {
    translation: 'WeFaber · from “we fabricate”',
    lead: 'We ship products people use.',
    body: 'The name is a commitment we can be held to: what leaves the studio runs, and someone uses it. A prototype nobody uses stays a prototype.',
    outputsLabel: 'What we make',
    outputs: ['Platforms', 'Tools', 'Digital products'],
    mark: 'WEFABER',
    derived: 'WE FABRICATE',
    stem: 'FAB',
  },
  mission: {
    heading: 'Software and applied AI from Montevideo.',
    body: 'JobIt helps people in Uruguay find a first job. LearnIt is for learning a language. MyChecklist keeps a team’s tasks next to its GitHub issues. We measure each product by whether people keep using it.',
  },
  values: {
    heading: 'The values behind every product.',
    items: [
      {
        title: 'Software in the open.',
        body: 'We build on open-source packages and publish what we can. Shared tooling is how a small studio keeps up with larger ones.',
      },
      {
        title: 'Privacy by default',
        body: 'We collect what a product needs to work. Anything beyond that needs your explicit choice.',
      },
    ],
  },
  techPage: {
    avoidHeading: 'What we avoid, and why',
    avoidIntro:
      'Choices we decided against. Changing one needs a reason better than habit.',
  },
  pages: {
    '/values': {
      title: 'Values: why WeFaber exists | WeFaber',
      description:
        'Why WeFaber exists, where the name comes from, and the two principles behind our products: open source and privacy.',
      eyebrow: 'Values',
      heading: 'Why WeFaber exists',
      lede: 'Where the name comes from, what we build, and the two principles every product follows.',
    },
    '/tech': {
      title: 'Technology: what we build with, and why | WeFaber',
      description:
        'The languages, frameworks and infrastructure WeFaber uses for its products, the reason for each choice, and what we avoid.',
      eyebrow: 'Technology',
      heading: 'What we build with, and why.',
      lede: 'The stack we use for our products, the reason for each choice, and the options we ruled out.',
    },
    '/design': {
      title: 'Design: colours, type and motion | WeFaber',
      description:
        'How wefaber.net is designed: colour tokens with their contrast in light and dark, type scale, radii, buttons, motion and brand files.',
      eyebrow: 'Design',
      heading: 'How WeFaber is designed',
      lede: 'The tokens this site is built with. Contrast ratios are computed from those colours.',
    },
    '/press': {
      title: 'Press: facts and brand files | WeFaber',
      description:
        'WeFaber in one line and one paragraph, the facts about the studio and its brand files for anyone writing about it.',
      eyebrow: 'Press',
      heading: 'WeFaber for press',
      lede: 'What the studio is, what it builds and the files to show it with.',
    },
    '/investors': {
      title: 'Investors: what WeFaber has built | WeFaber',
      description:
        'What the Montevideo software studio WeFaber has online today: its products, its own tools and where to send investor enquiries.',
      eyebrow: 'Investors',
      heading: 'What we have built',
      lede: 'The products and tools online today, and where to write.',
    },
    '/contacto': {
      title: 'Contact: write to WeFaber | WeFaber',
      description:
        'Write to WeFaber at hola@wefaber.net about a project, a collaboration, press or investment. There is no form and no account.',
      eyebrow: 'Contact',
      heading: 'Write to us',
      lede: 'One address. Pick a topic and the subject is filled in.',
    },
    '/changelog': {
      title: 'Changelog: what changed on wefaber.net | WeFaber',
      description:
        'What changed on wefaber.net in each version, from the newest to the first one, with the date and a short note in plain words.',
      eyebrow: 'Changelog',
      heading: 'What changed',
      lede: 'Every version of this site, newest first.',
    },
  },
  brand: brandEn,
  notFound: {
    title: 'Page not found | WeFaber',
    heading: 'This page does not exist.',
    body: 'The link may be old, or the address has a typo.',
    cta: 'Go to the home page',
  },
  contact: {
    heading: 'Open JobIt, or write to us.',
    body: 'For a project or a collaboration, write to hola@wefaber.net.',
    emailLabel: 'Email',
    githubLabel: 'GitHub',
    linkedinLabel: 'LinkedIn',
  },
  footer: {
    tagline: 'Software and applied AI from Montevideo.',
    rights: 'All rights reserved.',
    sitemapLabel: 'Site map',
    groups: [
      {
        label: 'Explore',
        links: [
          { href: '/#products', label: 'Products' },
          { href: '/tech', label: 'Technology' },
          { href: '/design', label: 'Design' },
          { href: '/changelog', label: 'Changelog' },
        ],
      },
      {
        label: 'Company',
        links: [
          { href: '/values', label: 'Values' },
          { href: '/press', label: 'Press' },
          { href: '/investors', label: 'Investors' },
          { href: '/contacto', label: 'Contact' },
        ],
      },
    ],
  },
}

const es: Copy = {
  meta: {
    title: 'WeFaber: estudio de software en Montevideo',
    description:
      'WeFaber es un estudio de software en Montevideo. Construye JobIt, LearnIt y MyChecklist; JobIt ayuda a encontrar el primer trabajo en Uruguay sin crear una cuenta.',
    ogLocale: 'es_UY',
  },
  nav: {
    label: 'Navegación principal',
    links: [
      { href: '/#products', label: 'Productos' },
      { href: '/values', label: 'Valores' },
      { href: '/tech', label: 'Tecnología' },
    ],
    contact: 'Contacto',
    switchTo: 'EN',
    switchToLabel: 'Switch to English',
    skipToContent: 'Ir al contenido',
    menu: 'Menú',
    close: 'Cerrar',
  },
  hero: {
    headline: 'Un estudio de software en Montevideo.',
    lede: 'Hacemos JobIt, LearnIt y MyChecklist. JobIt ayuda a encontrar el primer trabajo en Uruguay sin crear una cuenta.',
    ctaPrimary: 'Abrir JobIt',
  },
  products: {
    heading: 'Productos que la gente usa hoy.',
    intro:
      'Productos en vivo y en beta, cada uno en su propia dirección. Los proyectos en pruebas privadas no aparecen acá.',
    jobit: {
      facts: [
        'Buscar sin crear una cuenta.',
        'Filtrar por área, ubicación, horario y nivel de entrada.',
        'Incluye los llamados que publica el Estado a través de Uruguay Concursa.',
        'Las ofertas guardadas y descartadas quedan en tu navegador.',
      ],
    },
    open: 'Abrir',
    newTab: '(se abre en una pestaña nueva)',
    status: {
      live: 'En vivo',
      beta: 'Beta',
    },
  },
  teaser: {
    values: { cta: 'Leer los valores' },
  },
  home: {
    slogan: ['Innovamos,', 'ideamos', 'y', 'creamos'],
    productsHeading: 'Nuestros productos',
    toolsHeading: 'Herramientas',
    toolsIntro: 'Lo que construimos y usamos para hacer los productos.',
    etherHint: 'Tocá a Ether para cambiar su humor',
    shots: {
      jobit: 'Pantalla de búsqueda de JobIt',
      learnit: 'Portada de LearnIt',
      mychecklist: 'Pantalla de entrada de MyChecklist',
    },
    tabs: ['Misión', 'Valores', 'El nombre', 'Inversores', 'Contacto'],
    aboutLabel: 'Sobre WeFaber',
    investorsHeading: 'Dónde estamos',
    investorsStudio:
      'Un estudio de software en Montevideo, Uruguay. Hacemos nuestros propios productos y las herramientas que los sostienen.',
    investorsCounts: {
      product: 'productos en línea:',
      tool: 'herramientas propias:',
    },
    investorsLead: 'Consultas de inversión:',
    contactHeading: 'Escribinos',
    contactLead: 'Para un proyecto o una colaboración:',
    tech: 'Tecnología',
    footerGroups: ['Productos', 'Estudio', 'Enlaces'],
    backers: 'Gracias por el apoyo de',
    theme: 'Cambiar tema',
    replay: 'Repetir la intro',
    skip: 'Clic o rueda para saltar la intro',
  },
  hive: {
    pause: 'Pausar animación',
    play: 'Reanudar animación',
  },
  theName: {
    translation: 'WeFaber · del inglés “we fabricate”',
    lead: 'Sacamos productos que la gente usa.',
    body: 'El nombre es un compromiso que se nos puede reclamar: lo que sale del estudio funciona y alguien lo usa. Un prototipo que nadie usa sigue siendo un prototipo.',
    outputsLabel: 'Lo que hacemos',
    outputs: ['Plataformas', 'Herramientas', 'Productos digitales'],
    mark: 'WEFABER',
    derived: 'FABRICAMOS',
    stem: 'FAB',
  },
  mission: {
    heading: 'Software e IA aplicada desde Montevideo.',
    body: 'JobIt ayuda a encontrar un primer trabajo en Uruguay. LearnIt sirve para aprender un idioma. MyChecklist mantiene las tareas de un equipo junto a sus issues de GitHub. Medimos cada producto por si la gente sigue usándolo.',
  },
  values: {
    heading: 'Los valores detrás de cada producto.',
    items: [
      {
        title: 'Software abierto',
        body: 'Construimos sobre paquetes de código abierto y publicamos lo que podemos. Las herramientas compartidas son la forma en que un estudio chico se mantiene al día.',
      },
      {
        title: 'Privacidad por defecto',
        body: 'Recolectamos lo que un producto necesita para funcionar. Cualquier cosa más requiere que vos lo elijas.',
      },
    ],
  },
  techPage: {
    avoidHeading: 'Lo que evitamos, y por qué',
    avoidIntro:
      'Elecciones que descartamos. Cambiar una pide un motivo mejor que la costumbre.',
  },
  pages: {
    '/values': {
      title: 'Valores: por qué existe WeFaber | WeFaber',
      description:
        'Por qué existe WeFaber, de dónde viene el nombre y los dos principios detrás de nuestros productos: código abierto y privacidad.',
      eyebrow: 'Valores',
      heading: 'Por qué existe WeFaber',
      lede: 'De dónde viene el nombre, qué construimos y los dos principios que siguen todos nuestros productos.',
    },
    '/tech': {
      title: 'Tecnología: con qué construimos, y por qué | WeFaber',
      description:
        'Los lenguajes, frameworks e infraestructura que WeFaber usa en sus productos, el motivo de cada elección y lo que evitamos.',
      eyebrow: 'Tecnología',
      heading: 'Con qué construimos, y por qué.',
      lede: 'El stack que usamos en nuestros productos, el motivo de cada elección y las opciones que descartamos.',
    },
    '/design': {
      title: 'Diseño: color, tipografía y movimiento | WeFaber',
      description:
        'Cómo está diseñado wefaber.net: colores con su contraste en claro y oscuro, tipografía, radios, botones, movimiento y archivos de marca.',
      eyebrow: 'Diseño',
      heading: 'Cómo está diseñado WeFaber',
      lede: 'Los tokens con los que está hecho este sitio. El contraste se calcula a partir de esos colores.',
    },
    '/press': {
      title: 'Prensa: datos y archivos de marca | WeFaber',
      description:
        'WeFaber en una línea y en un párrafo, los datos del estudio y sus archivos de marca para quien escriba sobre él.',
      eyebrow: 'Prensa',
      heading: 'WeFaber para prensa',
      lede: 'Qué es el estudio, qué construye y los archivos para mostrarlo.',
    },
    '/investors': {
      title: 'Inversores: lo que WeFaber construyó | WeFaber',
      description:
        'Lo que el estudio de software WeFaber, de Montevideo, tiene en línea: sus productos, sus herramientas y dónde hacer consultas.',
      eyebrow: 'Inversores',
      heading: 'Lo que construimos',
      lede: 'Los productos y herramientas en línea hoy, y dónde escribir.',
    },
    '/contacto': {
      title: 'Contacto: escribile a WeFaber | WeFaber',
      description:
        'Escribile a WeFaber a hola@wefaber.net por un proyecto, una colaboración, prensa o inversión. Sin formulario y sin cuenta.',
      eyebrow: 'Contacto',
      heading: 'Escribinos',
      lede: 'Una sola dirección. Elegí el tema y el asunto ya va puesto.',
    },
    '/changelog': {
      title: 'Novedades: qué cambió en wefaber.net | WeFaber',
      description:
        'Qué cambió en wefaber.net en cada versión, de la más nueva a la primera, con la fecha y una nota corta en palabras simples.',
      eyebrow: 'Novedades',
      heading: 'Qué cambió',
      lede: 'Cada versión de este sitio, la más nueva primero.',
    },
  },
  brand: brandEs,
  notFound: {
    title: 'Página no encontrada | WeFaber',
    heading: 'Esta página no existe.',
    body: 'El enlace puede ser viejo o la dirección tener un error.',
    cta: 'Ir a la página de inicio',
  },
  contact: {
    heading: 'Abrí JobIt o escribinos.',
    body: 'Para un proyecto o una colaboración, escribinos a hola@wefaber.net.',
    emailLabel: 'Correo',
    githubLabel: 'GitHub',
    linkedinLabel: 'LinkedIn',
  },
  footer: {
    tagline: 'Software e IA aplicada desde Montevideo.',
    rights: 'Todos los derechos reservados.',
    sitemapLabel: 'Mapa del sitio',
    groups: [
      {
        label: 'Explorar',
        links: [
          { href: '/#products', label: 'Productos' },
          { href: '/tech', label: 'Tecnología' },
          { href: '/design', label: 'Diseño' },
          { href: '/changelog', label: 'Novedades' },
        ],
      },
      {
        label: 'Empresa',
        links: [
          { href: '/values', label: 'Valores' },
          { href: '/press', label: 'Prensa' },
          { href: '/investors', label: 'Inversores' },
          { href: '/contacto', label: 'Contacto' },
        ],
      },
    ],
  },
}

export const copy: Record<Language, Copy> = { en, es }
