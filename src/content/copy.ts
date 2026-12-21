// Explicit extension: this module is also read by vite.config.ts, which is
// type-checked under nodenext resolution.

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

/** Labels of the JobIt search screen drawn in the Products section. */
export interface JobItFrame {
  readonly url: string
  readonly title: string
  readonly searchPlaceholder: string
  readonly search: string
  readonly filters: readonly string[]
  readonly jobs: readonly {
    readonly role: string
    readonly place: string
    readonly tag: string
  }[]
  readonly save: string
  readonly discard: string
  readonly saved: string
}

/** A statement for the word-highlight moment: plain lead, one strong word, plain tail. */
export interface Statement {
  readonly label: string
  readonly before: string
  readonly strong: string
  readonly after: string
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
  }
  readonly hero: {
    /** The h1: what is sold and where, 2 to 8 words. */
    readonly headline: string
    readonly lede: string
    readonly ctaPrimary: string
    readonly ctaSecondary: string
    readonly facts: readonly {
      readonly label: string
      readonly value: string
    }[]
  }
  readonly products: {
    readonly heading: string
    readonly intro: string
    readonly jobit: {
      /** What JobIt does today, one concrete fact per line. */
      readonly facts: readonly string[]
      readonly frame: JobItFrame
    }
    readonly toolsHeading: string
    readonly open: string
    readonly newTab: string
    readonly status: Readonly<Record<'live' | 'beta', string>>
  }
  readonly more: {
    readonly heading: string
    readonly intro: string
  }
  readonly tools: {
    readonly heading: string
    readonly intro: string
    readonly lines: Readonly<Record<string, string>>
  }
  readonly statement: Statement
  readonly teaser: {
    readonly values: TeaserCard
    readonly tech: TeaserCard
  }
  readonly techHome: {
    readonly heading: string
    readonly summary: string
    readonly groups: readonly string[]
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
  },
  hero: {
    headline: 'A software studio in Montevideo.',
    lede: 'We build JobIt, LearnIt and MyChecklist. JobIt helps people in Uruguay find their first job without creating an account.',
    ctaPrimary: 'Open JobIt',
    ctaSecondary: 'See the stack',
    facts: [
      { label: 'Studio', value: 'Montevideo, Uruguay' },
      { label: 'Live today', value: 'JobIt, MyChecklist' },
      { label: 'In beta', value: 'LearnIt, WeGraph' },
    ],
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
      frame: {
        url: 'jobs.wefaber.net',
        title: 'JobIt · Search',
        searchPlaceholder: 'Role, field or company',
        search: 'Search jobs',
        filters: ['Administration', 'Montevideo', 'Day shift', 'Entry level'],
        jobs: [
          {
            role: 'Administrative assistant',
            place: 'Montevideo · Full time',
            tag: 'No experience needed',
          },
          {
            role: 'Junior developer',
            place: 'Montevideo · Full time',
            tag: 'Entry level',
          },
          {
            role: 'Warehouse operator',
            place: 'Canelones · Shift work',
            tag: 'No experience needed',
          },
        ],
        save: 'Save',
        discard: 'Discard',
        saved: 'Saved in this browser',
      },
    },
    toolsHeading: 'Tools we build and run',
    open: 'Open',
    newTab: '(opens in a new tab)',
    status: {
      live: 'Live',
      beta: 'Beta',
    },
  },
  more: {
    heading: 'LearnIt and MyChecklist.',
    intro: 'LearnIt is in beta; MyChecklist is live on GitHub issues.',
  },
  tools: {
    heading: 'Tools behind our products.',
    intro: 'Five tools we run every day, each at its own address.',
    lines: {
      wegraph: 'Memory for coding agents over MCP.',
      kit: 'Shared design tokens and components.',
      ether: 'Operations agent for deploys and CI.',
      cdn: 'Asset hosting with a CLI and search.',
      status: 'Uptime for every WeFaber service.',
    },
  },
  statement: {
    label: 'How we measure the work',
    before:
      'We build JobIt, LearnIt and MyChecklist in Montevideo, and measure each one by whether people keep using it. ',
    strong: 'Open source',
    after: ' and privacy by default, in every product we ship.',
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
  techHome: {
    heading: 'The technology behind each product.',
    summary:
      'TypeScript and Bun on the server, React and Vite in the browser, rootless Podman on a Linux VPS.',
    groups: [
      'Language & runtime',
      'Frontend',
      'API',
      'Tooling',
      'Infrastructure',
      'AI and agents',
    ],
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
  },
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
  },
  hero: {
    headline: 'Un estudio de software en Montevideo.',
    lede: 'Hacemos JobIt, LearnIt y MyChecklist. JobIt ayuda a encontrar el primer trabajo en Uruguay sin crear una cuenta.',
    ctaPrimary: 'Abrir JobIt',
    ctaSecondary: 'Ver el stack',
    facts: [
      { label: 'Estudio', value: 'Montevideo, Uruguay' },
      { label: 'En vivo', value: 'JobIt, MyChecklist' },
      { label: 'En beta', value: 'LearnIt, WeGraph' },
    ],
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
      frame: {
        url: 'jobs.wefaber.net',
        title: 'JobIt · Búsqueda',
        searchPlaceholder: 'Puesto, área o empresa',
        search: 'Buscar empleos',
        filters: [
          'Administración',
          'Montevideo',
          'Horario diurno',
          'Primer empleo',
        ],
        jobs: [
          {
            role: 'Asistente administrativo',
            place: 'Montevideo · Tiempo completo',
            tag: 'Sin experiencia',
          },
          {
            role: 'Desarrollador junior',
            place: 'Montevideo · Tiempo completo',
            tag: 'Nivel de entrada',
          },
          {
            role: 'Operario de depósito',
            place: 'Canelones · Turnos',
            tag: 'Sin experiencia',
          },
        ],
        save: 'Guardar',
        discard: 'Descartar',
        saved: 'Guardado en este navegador',
      },
    },
    toolsHeading: 'Herramientas que construimos y usamos',
    open: 'Abrir',
    newTab: '(se abre en una pestaña nueva)',
    status: {
      live: 'En vivo',
      beta: 'Beta',
    },
  },
  more: {
    heading: 'LearnIt y MyChecklist.',
    intro:
      'LearnIt está en beta y genera ejercicios de idiomas para tu nivel. MyChecklist está en vivo y conecta las listas de tareas de un equipo con sus issues de GitHub.',
  },
  tools: {
    heading: 'Herramientas detrás de nuestros productos.',
    intro:
      'Cinco herramientas que usamos todos los días, cada una en su dirección.',
    lines: {
      wegraph: 'Memoria para agentes de código por MCP.',
      kit: 'Tokens de diseño y componentes compartidos.',
      ether: 'Agente de operaciones para deploys y CI.',
      cdn: 'Hosting de assets con CLI y búsqueda.',
      status: 'Disponibilidad de cada servicio WeFaber.',
    },
  },
  statement: {
    label: 'Cómo medimos el trabajo',
    before:
      'Construimos JobIt, LearnIt y MyChecklist en Montevideo, y medimos cada uno por si la gente sigue usándolo. ',
    strong: 'Código abierto',
    after: ' y privacidad por defecto, en cada producto que sale.',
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
  techHome: {
    heading: 'La tecnología detrás de cada producto.',
    summary:
      'TypeScript y Bun en el servidor, React y Vite en el navegador, Podman rootless sobre un VPS Linux.',
    groups: [
      'Lenguaje y runtime',
      'Frontend',
      'API',
      'Herramientas',
      'Infraestructura',
      'IA y agentes',
    ],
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
  },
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
