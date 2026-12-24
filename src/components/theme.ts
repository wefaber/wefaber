import { useState } from 'react'

const THEME_KEY = 'wefaber:theme'
export type Theme = 'light' | 'dark'

/** null in the prerender: the stylesheet follows the system until the client knows. */
function initialTheme(): Theme | null {
  if (typeof window === 'undefined') return null
  const stored = window.localStorage.getItem(THEME_KEY)
  if (stored === 'light' || stored === 'dark') return stored
  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light'
}

export function useTheme() {
  const [theme, setTheme] = useState(initialTheme)
  function toggleTheme() {
    const next: Theme = theme === 'dark' ? 'light' : 'dark'
    window.localStorage.setItem(THEME_KEY, next)
    setTheme(next)
  }
  return [theme ?? undefined, toggleTheme] as const
}
