/** Copy of the four brand pages. Read it through `copy[lang].brand`. */
import type { Block } from './copy.ts'

export interface BrandCopy {
  readonly subnavLabel: string
  readonly files: string
  readonly nameRule: string
  readonly download: string
  readonly logo: {
    readonly clearTitle: string
    readonly clearAlt: string
    readonly clearRule: string
    readonly sizeTitle: string
    readonly sizeRule: string
    readonly avoidTitle: string
    readonly avoid: readonly string[]
  }
  /** Name and use of cream, ink, forest and lime. */
  readonly palette: readonly (readonly [name: string, use: string])[]
  /** One per family: Special Gothic, Plus Jakarta Sans, JetBrains Mono. */
  readonly fontUses: readonly string[]
  readonly design: {
    readonly principles: string
    readonly color: string
    readonly colorIntro: string
    readonly panels: string
    readonly light: string
    readonly dark: string
    readonly caption: string
    readonly pair: string
    readonly pass: string
    readonly fail: string
    readonly type: string
    readonly radii: string
    readonly buttons: string
    readonly primary: string
    readonly secondary: string
    readonly round: string
    readonly motion: string
    readonly motionIntro: string
    readonly value: string
    readonly use: string
    /** One per `--mh-m-*` duration in home.css, then one for the easing. */
    readonly motionUses: readonly string[]
  }
  readonly press: {
    readonly about: string
    readonly oneLine: string
    readonly paragraph: string
    readonly factsTitle: string
    readonly facts: Readonly<
      Record<
        'what' | 'where' | 'founder' | 'products' | 'tools' | 'email' | 'web',
        string
      >
    >
    readonly what: string
    readonly where: string
    readonly write: string
    readonly subject: string
  }
  readonly investors: {
    readonly write: string
    readonly subject: string
  }
  readonly contact: {
    readonly topics: readonly (Block & {
      readonly action: string
      readonly subject: string
    })[]
  }
}

export const brandEn: BrandCopy = {
  subnavLabel: 'Brand pages',
  files: 'Logo',
  nameRule: 'The name is written WeFaber, with a capital W and F.',
  download: 'Download',
  logo: {
    clearTitle: 'Clear space',
    clearAlt:
      'The wordmark with a square as tall as its capitals free on each side.',
    clearRule:
      'Leave at least one capital height free on every side of the wordmark.',
    sizeTitle: 'Minimum size',
    sizeRule:
      'Wordmark: 96 px wide on screen, 20 mm in print. Square mark: 16 px.',
    avoidTitle: 'Do not',
    avoid: [
      'Stretch, rotate or redraw it.',
      'Use colours outside the palette, gradients, shadows or outlines.',
      'Place it on a photo or a colour that leaves it hard to read.',
    ],
  },
  palette: [
    ['Cream', 'Light background, and text on forest.'],
    ['Ink', 'Text, and the dark background.'],
    ['Forest', 'Shapes and controls on cream. The square mark.'],
    ['Lime', 'Shapes and controls on ink.'],
  ],
  fontUses: [
    'Wordmark (bold) and headings (regular), at 125% width.',
    'Body text and controls.',
    'Values and code.',
  ],
  design: {
    principles: 'Principles',
    color: 'Colour',
    colorIntro:
      'Normal text needs 4.5:1 to pass WCAG AA. Every ratio below is computed from the colours shown.',
    panels: 'Product colour',
    light: 'Light',
    dark: 'Dark',
    caption: 'Contrast in both themes',
    pair: 'Text / background',
    pass: 'AA',
    fail: 'below AA',
    type: 'Type',
    radii: 'Radii',
    buttons: 'Buttons',
    primary: 'Primary',
    secondary: 'Secondary',
    round: 'Round control',
    motion: 'Motion',
    motionIntro:
      'The durations and the easing of the home page and these pages.',
    value: 'Value',
    use: 'Used for',
    motionUses: [
      'Letter weight under the pointer in the footer',
      'A tab panel appearing',
      'The menu highlight sliding to a section',
      'The ring travelling between tools',
      'The overshoot of the menu highlight and the panels',
    ],
  },
  press: {
    about: 'About',
    oneLine: 'WeFaber is a software studio in Montevideo, Uruguay.',
    paragraph:
      'WeFaber builds its own products, JobIt, LearnIt and MyChecklist, and the tools behind them. JobIt helps people in Uruguay find a first job without creating an account.',
    factsTitle: 'Facts',
    facts: {
      what: 'What it is',
      where: 'Where',
      founder: 'Founder',
      products: 'Products',
      tools: 'Tools',
      email: 'Email',
      web: 'Web',
    },
    what: 'Software studio',
    where: 'Montevideo, Uruguay',
    write: 'Write about press',
    subject: 'Press: WeFaber',
  },
  investors: {
    write: 'Write about investment',
    subject: 'Investors: WeFaber',
  },
  contact: {
    topics: [
      {
        title: 'Projects',
        body: 'For a project or a collaboration.',
        action: 'Write about a project',
        subject: 'Project: WeFaber',
      },
      {
        title: 'Press',
        body: 'For an article or an interview.',
        action: 'Write about press',
        subject: 'Press: WeFaber',
      },
      {
        title: 'Investors',
        body: 'For investor enquiries.',
        action: 'Write about investment',
        subject: 'Investors: WeFaber',
      },
    ],
  },
}

export const brandEs: BrandCopy = {
  subnavLabel: 'Páginas de marca',
  files: 'Logo',
  nameRule: 'El nombre se escribe WeFaber, con W y F mayúsculas.',
  download: 'Descargar',
  logo: {
    clearTitle: 'Zona segura',
    clearAlt:
      'El logotipo con un cuadrado del alto de sus mayúsculas libre a cada lado.',
    clearRule:
      'Dejá libre al menos una altura de mayúscula en cada lado del logotipo.',
    sizeTitle: 'Tamaño mínimo',
    sizeRule:
      'Logotipo: 96 px de ancho en pantalla, 20 mm impreso. Símbolo cuadrado: 16 px.',
    avoidTitle: 'No hacer',
    avoid: [
      'Estirarlo, rotarlo o redibujarlo.',
      'Usar colores fuera de la paleta, degradados, sombras o contornos.',
      'Ponerlo sobre una foto o un color que no deje leerlo.',
    ],
  },
  palette: [
    ['Crema', 'Fondo claro, y texto sobre bosque.'],
    ['Tinta', 'Texto, y fondo oscuro.'],
    ['Bosque', 'Formas y controles sobre crema. El símbolo cuadrado.'],
    ['Lima', 'Formas y controles sobre tinta.'],
  ],
  fontUses: [
    'Logotipo (negrita) y títulos (regular), al 125% de ancho.',
    'Texto y controles.',
    'Valores y código.',
  ],
  design: {
    principles: 'Principios',
    color: 'Color',
    colorIntro:
      'El texto normal necesita 4,5:1 para pasar WCAG AA. Cada número sale de los colores que se muestran.',
    panels: 'Color de producto',
    light: 'Claro',
    dark: 'Oscuro',
    caption: 'Contraste en los dos temas',
    pair: 'Texto / fondo',
    pass: 'AA',
    fail: 'no llega a AA',
    type: 'Tipografía',
    radii: 'Radios',
    buttons: 'Botones',
    primary: 'Primario',
    secondary: 'Secundario',
    round: 'Control redondo',
    motion: 'Movimiento',
    motionIntro: 'Las duraciones y la curva del inicio y de estas páginas.',
    value: 'Valor',
    use: 'Se usa en',
    motionUses: [
      'El peso de las letras bajo el puntero en el footer',
      'Un panel de pestaña que aparece',
      'El resaltado del menú que se desliza a una sección',
      'El anillo que viaja entre herramientas',
      'El rebote del resaltado del menú y de los paneles',
    ],
  },
  press: {
    about: 'Qué es',
    oneLine: 'WeFaber es un estudio de software en Montevideo, Uruguay.',
    paragraph:
      'WeFaber construye sus propios productos, JobIt, LearnIt y MyChecklist, y las herramientas que los sostienen. JobIt ayuda a encontrar el primer trabajo en Uruguay sin crear una cuenta.',
    factsTitle: 'Datos',
    facts: {
      what: 'Qué es',
      where: 'Dónde',
      founder: 'Fundador',
      products: 'Productos',
      tools: 'Herramientas',
      email: 'Correo',
      web: 'Web',
    },
    what: 'Estudio de software',
    where: 'Montevideo, Uruguay',
    write: 'Escribir por prensa',
    subject: 'Prensa: WeFaber',
  },
  investors: {
    write: 'Escribir por inversión',
    subject: 'Inversores: WeFaber',
  },
  contact: {
    topics: [
      {
        title: 'Proyectos',
        body: 'Para un proyecto o una colaboración.',
        action: 'Escribir por un proyecto',
        subject: 'Proyecto: WeFaber',
      },
      {
        title: 'Prensa',
        body: 'Para una nota o una entrevista.',
        action: 'Escribir por prensa',
        subject: 'Prensa: WeFaber',
      },
      {
        title: 'Inversores',
        body: 'Para consultas de inversión.',
        action: 'Escribir por inversión',
        subject: 'Inversores: WeFaber',
      },
    ],
  },
}
