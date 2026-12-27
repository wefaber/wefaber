/**
 * What changed on wefaber.net, one entry per package.json version, newest first. Written from the
 * merged pull requests; a test fails when the current version has no entry.
 */
export interface Release {
  readonly version: string
  /** ISO day the version was committed. */
  readonly date: string
  readonly en: string
  readonly es: string
}

export const releases: readonly Release[] = [
  {
    version: '0.7.3',
    date: '2026-12-27',
    en: 'robots.txt no longer names Google-Extended, so Gemini can read the site again.',
    es: 'robots.txt ya no nombra Google-Extended, así Gemini puede volver a leer el sitio.',
  },
  {
    version: '0.7.2',
    date: '2026-12-24',
    en: "Pages now change through the home's intro transition, with the destination's name in the central bar.",
    es: 'Las páginas ahora cambian con la transición de la intro de la home, con el nombre del destino en la barra central.',
  },
  {
    version: '0.7.1',
    date: '2026-12-24',
    en: 'On phones, long sections scroll inside the section. A menu in the header reaches press, brand and the other pages that were only in the footer.',
    es: 'En el teléfono, las secciones largas se scrollean dentro de la sección. Un menú en el header lleva a prensa, marca y las demás páginas que antes solo estaban en el footer.',
  },
  {
    version: '0.7.0',
    date: '2026-12-24',
    en: "Every page now has the home's design and footer, the brand kit matches it, and the startup programs that support us show near the top.",
    es: 'Todas las páginas tienen ahora el diseño y el footer de la home, el kit de marca coincide con él, y los programas de startups que nos apoyan se ven arriba.',
  },
  {
    version: '0.6.0',
    date: '2026-12-24',
    en: 'This changelog page.',
    es: 'Esta página de novedades.',
  },
  {
    version: '0.5.0',
    date: '2026-12-23',
    en: 'Design, press, investors and contact pages, in light and dark.',
    es: 'Páginas de diseño, prensa, inversores y contacto, en claro y oscuro.',
  },
  {
    version: '0.4.1',
    date: '2026-12-23',
    en: 'The scrolling home is back, with fixes for phones, a new intro and a smoother join with the footer.',
    es: 'Vuelve el inicio con scroll, con arreglos para teléfonos, una intro nueva y una unión más suave con el footer.',
  },
  {
    version: '0.4.0',
    date: '2026-12-23',
    en: 'First version of the scrolling home, with transitions between sections. Withdrawn the same day.',
    es: 'Primera versión del inicio con scroll y transiciones entre secciones. Se retiró el mismo día.',
  },
  {
    version: '0.3.1',
    date: '2026-12-21',
    en: 'A rebuild of the home with one screen per section. Published together with 0.4.0.',
    es: 'El inicio rehecho con una pantalla por sección. Se publicó junto con la 0.4.0.',
  },
  {
    version: '0.3.0',
    date: '2026-12-21',
    en: 'Fewer decorative elements, real product screenshots and simpler navigation. Published together with 0.4.0.',
    es: 'Menos adornos, capturas reales de los productos y una navegación más simple. Se publicó junto con la 0.4.0.',
  },
  {
    version: '0.2.3',
    date: '2026-12-18',
    en: 'Automated checks run on every change before it is published.',
    es: 'Cada cambio pasa por controles automáticos antes de publicarse.',
  },
  {
    version: '0.2.2',
    date: '2026-12-13',
    en: 'A dark green for the logo mark, chosen for its contrast.',
    es: 'Un verde oscuro para la marca del logo, elegido por su contraste.',
  },
  {
    version: '0.2.1',
    date: '2026-12-07',
    en: 'Search engines now get the same page addresses the site serves.',
    es: 'Los buscadores ahora reciben las mismas direcciones que sirve el sitio.',
  },
  {
    version: '0.2.0',
    date: '2026-12-05',
    en: 'Values and technology pages. The home lists only products that are live or in public beta.',
    es: 'Páginas de valores y tecnología. El inicio muestra solo productos online o en beta pública.',
  },
  {
    version: '0.1.0',
    date: '2026-11-23',
    en: 'The home can be read without JavaScript, so search engines and AI assistants see its content.',
    es: 'El inicio se lee sin JavaScript, así los buscadores y los asistentes de IA ven su contenido.',
  },
]
