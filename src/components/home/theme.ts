/** The light or dark theme shared by the home and the brand pages. */
import { useState } from 'react'

const THEME_KEY = 'wefaber:theme'
type Theme = 'light' | 'dark'

function initialTheme(): Theme {
  if (typeof window === 'undefined') return 'light'
  const stored = window.localStorage.getItem(THEME_KEY)
  if (stored === 'light' || stored === 'dark') return stored
  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light'
}

export function useTheme(): [Theme, () => void] {
  const [theme, setTheme] = useState<Theme>(initialTheme)

  function changeTheme() {
    const next = theme === 'dark' ? 'light' : 'dark'
    window.localStorage.setItem(THEME_KEY, next)
    setTheme(next)
  }

  return [theme, changeTheme]
}
