/** Every public route. Each one is prerendered to its own static HTML file. */
const BRAND_ROUTES = ['/design', '/press', '/investors', '/contacto'] as const

/** Pages drawn in BrandShell: the four brand pages, plus those its sub-nav does not list. */
export const SHELL_ROUTES = [...BRAND_ROUTES, '/changelog'] as const

export type ShellRoute = (typeof SHELL_ROUTES)[number]

export const ROUTES = ['/', '/values', '/tech', ...SHELL_ROUTES] as const

export type Route = (typeof ROUTES)[number]

function isRoute(value: string): value is Route {
  return (ROUTES as readonly string[]).includes(value)
}

/**
 * Path the server actually serves: every route lives in `<route>/index.html`,
 * so nginx answers '/values' with a 301 to '/values/'. Canonical and sitemap
 * must use this form, or Google reports the listed URL as "Page with redirect".
 */
export function canonicalPath(route: Route): string {
  return route === '/' ? route : `${route}/`
}

/** '/values/' and '/values' are the same page. Anything unknown returns null. */
export function resolveRoute(pathname: string): Route | null {
  const normalized =
    pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname
  return isRoute(normalized) ? normalized : null
}

export interface Location {
  readonly pathname: string
  /** Includes the leading '#', or is empty. */
  readonly hash: string
}

/** Splits an internal href such as '/#products' into pathname and hash. */
export function splitHref(href: string): Location {
  const at = href.indexOf('#')
  const pathname = at === -1 ? href : href.slice(0, at)
  const hash = at === -1 ? '' : href.slice(at)
  return { pathname: pathname || '/', hash }
}
