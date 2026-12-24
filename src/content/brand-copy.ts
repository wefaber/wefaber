/** Copy of the four brand pages. Read it through `copy[lang].brand`. */
import type { Block } from './copy.ts'

export interface BrandCopy {
  readonly subnavLabel: string
  readonly files: string
  readonly nameRule: string
  readonly download: string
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
  files: 'Brand files',
  nameRule: 'The name is written WeFaber, with a capital W and F.',
  download: 'Download',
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
  files: 'Archivos de marca',
  nameRule: 'El nombre se escribe WeFaber, con W y F mayúsculas.',
  download: 'Descargar',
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
