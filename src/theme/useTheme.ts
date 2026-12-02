import { createContext, useContext } from 'react'

import type { Theme, ThemeName } from './tokens'

export interface ThemeContextValue {
  theme: Theme
  themeName: ThemeName
  setTheme: (name: ThemeName) => void
  toggle: () => void
}

export const ThemeContext = createContext<ThemeContextValue | null>(null)

export function useTheme(): ThemeContextValue {
  const value = useContext(ThemeContext)

  if (value === null) {
    throw new Error('useTheme precisa ser usado dentro de ThemeProvider')
  }

  return value
}
