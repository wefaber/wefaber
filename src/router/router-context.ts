import { createContext, use } from 'react'
import type { Route } from './routes'

export interface RouterState {
  readonly pathname: string
  readonly hash: string
  /** Null when the path is not one of ROUTES: renders NotFound. */
  readonly route: Route | null
  /** Pushes an internal href and moves focus / scroll the way a page change should. */
  readonly navigate: (href: string) => void
}

export const RouterContext = createContext<RouterState | null>(null)

export function useRouter(): RouterState {
  const state = use(RouterContext)
  if (state === null) {
    throw new Error('useRouter must be used inside <RouterProvider>')
  }
  return state
}
