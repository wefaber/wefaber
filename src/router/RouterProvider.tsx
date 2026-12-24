import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { RouterContext, type RouterState } from './router-context'
import { resolveRoute, splitHref, type Location } from './routes'

/** Moves focus to <main> after a page change, so screen readers announce the new page. */
function focusMain() {
  document.getElementById('main')?.focus({ preventScroll: true })
}

/**
 * Minimal router: the path lives in state, pushState keeps the URL honest, and
 * popstate keeps Back/Forward working. Each route is its own prerendered file,
 * so a plain link without JS still lands on the right page.
 */
export function RouterProvider({
  initialHref,
  children,
}: {
  /** Path plus optional hash. The server passes the route; the client passes window.location. */
  initialHref: string
  children: ReactNode
}) {
  const [location, setLocation] = useState<Location>(() =>
    splitHref(initialHref),
  )

  useEffect(() => {
    const onPopState = () => {
      setLocation({
        pathname: window.location.pathname,
        hash: window.location.hash,
      })
      // Picking a section is a hash change: the page and the focus stay where they are.
      if (!window.location.hash) {
        window.scrollTo(0, 0)
        focusMain()
      }
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  // Anchors on the home page (e.g. /#products) scroll to their section once it is mounted.
  useEffect(() => {
    if (!location.hash) return
    const target = document.getElementById(location.hash.slice(1))
    if (!target) return
    // A section already on screen does not move the page: the reader keeps their place.
    const { top } = target.getBoundingClientRect()
    const seen = top >= 0 && top < window.innerHeight * 0.7
    if (seen && target.classList.contains('brand-section')) return
    target.scrollIntoView()
  }, [location.pathname, location.hash])

  const navigate = useCallback((href: string) => {
    const next = splitHref(href)
    const changedPage = window.location.pathname !== next.pathname

    // The home and the inner pages are different shells with different scripts: load anew.
    if (
      changedPage &&
      [window.location.pathname, next.pathname].includes('/')
    ) {
      window.location.assign(href)
      return
    }

    window.history.pushState(null, '', href)
    setLocation(next)

    if (changedPage) {
      window.scrollTo(0, 0)
      focusMain()
    }
  }, [])

  const value = useMemo<RouterState>(
    () => ({
      pathname: location.pathname,
      hash: location.hash,
      route: resolveRoute(location.pathname),
      navigate,
    }),
    [location, navigate],
  )

  return <RouterContext value={value}>{children}</RouterContext>
}
