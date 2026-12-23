// Explicit extension: this module is also read by vite.config.ts, which is
// type-checked under nodenext resolution.
import { site } from '../config/site.ts'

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

export interface TeaserCard {
  readonly title: string
  readonly body: string
  readonly cta: string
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
  }
  readonly hero: {
    /** The h1: what we make and for whom. */
    readonly headline: string
    readonly lede: string
    readonly ctaPrimary: string
    readonly ctaSecondary: string
  }
  readonly products: {
    readonly heading: string
    readonly intro: string
    readonly jobit: {
      /** What JobIt does today, one concrete fact per line. */
      readonly facts: readonly string[]
    }
    readonly toolsHeading: string
    readonly open: string
    readonly newTab: string
    readonly status: Readonly<Record<'live' | 'beta', string>>
  }
  readonly teaser: {
    readonly values: TeaserCard
    readonly tech: TeaserCard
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
  readonly pages: Readonly<Record<'/values' | '/tech', PageCopy>>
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
    readonly formerly: string
    readonly sitemapLabel: string
    readonly groups: readonly {
      readonly label: string
      readonly links: readonly NavLink[]
    }[]
  }
}

const en: Copy = {
  meta: {
    title: 'WeFaber: software and applied AI from Montevideo',
    // Kept inside the 150-160 character window search engines display.
    description:
      'WeFaber builds JobIt, LearnIt and MyChecklist from Montevideo. JobIt helps people in Uruguay find a first job without creating an account.',
    ogLocale: 'en_US',
  },
  nav: {
    label: 'Main navigation',
    links: [
      { href: '/#products', label: 'Products' },
      { href: '/values', label: 'Values' },
      { href: '/tech', label: 'Tech' },
    ],
    contact: 'Contact',
    switchTo: 'ES',
    switchToLabel: 'Cambiar a español',
    skipToContent: 'Skip to content',
  },
  hero: {
    headline: 'We build JobIt, LearnIt and MyChecklist.',
    lede: 'A software studio in Montevideo. JobIt helps people in Uruguay find their first job without creating an account. LearnIt teaches languages with exercises generated for your level. MyChecklist links a team’s task lists to its GitHub issues.',
    ctaPrimary: 'Open JobIt',
    ctaSecondary: 'How we build',
  },
  products: {
    heading: 'What people use today.',
    intro:
      'Live products and betas, each at its own address. Projects in private testing are not listed.',
    jobit: {
      facts: [
        'Search without creating an account.',
        'Filter by field, location, schedule and entry-level.',
        'Includes the calls published by the State through Uruguay Concursa.',
        'Saved and discarded offers stay in your browser.',
      ],
    },
    toolsHeading: 'Tools we build and run',
    open: 'Open',
    newTab: '(opens in a new tab)',
    status: {
      live: 'Live',
      beta: 'Beta',
    },
  },
  teaser: {
    values: {
      title: 'Values',
      body: 'Open source and privacy, and how they apply to our products.',
      cta: 'Read the values',
    },
    tech: {
      title: 'Technology',
      body: 'The stack behind each product, and the reason for each choice.',
      cta: 'See the stack',
    },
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
    heading: 'Two principles in every product.',
    items: [
      {
        title: 'Open source',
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
  },
  notFound: {
    title: 'Page not found | WeFaber',
    heading: 'This page does not exist.',
    body: 'The link may be old, or the address has a typo.',
    cta: 'Go to the home page',
  },
  contact: {
    heading: 'Write to hola@wefaber.net',
    body: 'For a project, a collaboration, or a question about one of our products.',
    emailLabel: 'Email',
    githubLabel: 'GitHub',
    linkedinLabel: 'LinkedIn',
  },
  footer: {
    tagline: 'Software and applied AI from Montevideo.',
    rights: 'All rights reserved.',
    formerly: `formerly ${site.formerName}`,
    sitemapLabel: 'Site map',
    groups: [
      {
        label: 'Explore',
        links: [
          { href: '/#products', label: 'Products' },
          { href: '/tech', label: 'Tech' },
        ],
      },
      {
        label: 'Company',
        links: [
          { href: '/values', label: 'Values' },
          { href: '/#contact', label: 'Contact' },
        ],
      },
    ],
  },
}

const es: Copy = {
  meta: {
    title: 'WeFaber: software e IA aplicada desde Montevideo',
    description:
      'WeFaber construye JobIt, LearnIt y MyChecklist desde Montevideo. JobIt ayuda a encontrar el primer trabajo en Uruguay sin crear una cuenta.',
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
  },
  hero: {
    headline: 'Hacemos JobIt, LearnIt y MyChecklist.',
    lede: 'Un estudio de software en Montevideo. JobIt ayuda a encontrar el primer trabajo en Uruguay sin crear una cuenta. LearnIt enseña idiomas con ejercicios generados para tu nivel. MyChecklist conecta las listas de tareas de un equipo con sus issues de GitHub.',
    ctaPrimary: 'Abrir JobIt',
    ctaSecondary: 'Cómo construimos',
  },
  products: {
    heading: 'Lo que la gente usa hoy.',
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
    toolsHeading: 'Herramientas que construimos y usamos',
    open: 'Abrir',
    newTab: '(se abre en una pestaña nueva)',
    status: {
      live: 'En vivo',
      beta: 'Beta',
    },
  },
  teaser: {
    values: {
      title: 'Valores',
      body: 'Código abierto y privacidad, y cómo se aplican a nuestros productos.',
      cta: 'Leer los valores',
    },
    tech: {
      title: 'Tecnología',
      body: 'El stack de cada producto y el motivo de cada elección.',
      cta: 'Ver el stack',
    },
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
    heading: 'Dos principios en todos los productos.',
    items: [
      {
        title: 'Código abierto',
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
  },
  notFound: {
    title: 'Página no encontrada | WeFaber',
    heading: 'Esta página no existe.',
    body: 'El enlace puede ser viejo o la dirección tener un error.',
    cta: 'Ir a la página de inicio',
  },
  contact: {
    heading: 'Escribinos a hola@wefaber.net',
    body: 'Para un proyecto, una colaboración o una duda sobre alguno de nuestros productos.',
    emailLabel: 'Correo',
    githubLabel: 'GitHub',
    linkedinLabel: 'LinkedIn',
  },
  footer: {
    tagline: 'Software e IA aplicada desde Montevideo.',
    rights: 'Todos los derechos reservados.',
    formerly: `antes ${site.formerName}`,
    sitemapLabel: 'Mapa del sitio',
    groups: [
      {
        label: 'Explorar',
        links: [
          { href: '/#products', label: 'Productos' },
          { href: '/tech', label: 'Tecnología' },
        ],
      },
      {
        label: 'Empresa',
        links: [
          { href: '/values', label: 'Valores' },
          { href: '/#contact', label: 'Contacto' },
        ],
      },
    ],
  },
}

export const copy: Record<Language, Copy> = { en, es }
