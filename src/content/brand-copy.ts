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
    readonly light: string
    readonly dark: string
    readonly homeColor: string
    readonly pagesCaption: string
    readonly homeCaption: string
    readonly pair: string
    readonly pass: string
    readonly fail: string
    readonly type: string
    readonly radii: string
    readonly buttons: string
    readonly primary: string
    readonly secondary: string
    readonly small: string
    readonly motion: string
    readonly motionIntro: string
    readonly value: string
    readonly use: string
    /** One per DURATIONS entry in config/tokens.ts, then one for the easing. */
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
    light: 'Light',
    dark: 'Dark',
    homeColor: 'Home colour',
    pagesCaption: 'Contrast on the inner pages',
    homeCaption: 'Contrast on the home page',
    pair: 'Text / background',
    pass: 'AA',
    fail: 'below AA',
    type: 'Type',
    radii: 'Radii',
    buttons: 'Buttons',
    primary: 'Primary',
    secondary: 'Secondary',
    small: 'Small',
    motion: 'Motion',
    motionIntro:
      'The durations and the easing of buttons, links, menus and photographs.',
    value: 'Value',
    use: 'Used for',
    motionUses: [
      'A press',
      'Hover out',
      'Hover in',
      'A menu opening',
      'An indicator moving between tabs',
      'A photograph scaling',
      'The easing of every interface transition',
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
    light: 'Claro',
    dark: 'Oscuro',
    homeColor: 'Color de inicio',
    pagesCaption: 'Contraste en las páginas internas',
    homeCaption: 'Contraste en la página de inicio',
    pair: 'Texto / fondo',
    pass: 'AA',
    fail: 'no llega a AA',
    type: 'Tipografía',
    radii: 'Radios',
    buttons: 'Botones',
    primary: 'Primario',
    secondary: 'Secundario',
    small: 'Chico',
    motion: 'Movimiento',
    motionIntro:
      'Las duraciones y la curva de botones, enlaces, menús y fotografías.',
    value: 'Valor',
    use: 'Se usa en',
    motionUses: [
      'Al apretar',
      'Al sacar el puntero',
      'Al pasar el puntero',
      'Al abrir un menú',
      'Un indicador que viaja entre pestañas',
      'Una fotografía que escala',
      'La curva de todas las transiciones de la interfaz',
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
