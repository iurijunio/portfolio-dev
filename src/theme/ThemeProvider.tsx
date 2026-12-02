import { useCallback, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { ThemeProvider as StyledThemeProvider } from 'styled-components'

import { GlobalStyle } from './GlobalStyle'
import { readStoredTheme, readSystemTheme, themes, writeStoredTheme } from './theme'
import type { ThemeName } from './tokens'
import { ThemeContext } from './useTheme'

interface ThemeProviderProps {
  children: ReactNode
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  const [themeName, setThemeName] = useState<ThemeName>(
    () => readStoredTheme() ?? readSystemTheme(),
  )

  useEffect(() => {
    document.documentElement.dataset.theme = themeName
  }, [themeName])

  const setTheme = useCallback((name: ThemeName) => {
    setThemeName(name)
    writeStoredTheme(name)
  }, [])

  const toggle = useCallback(() => {
    setTheme(themeName === 'dark' ? 'light' : 'dark')
  }, [setTheme, themeName])

  const value = useMemo(
    () => ({ theme: themes[themeName], themeName, setTheme, toggle }),
    [setTheme, themeName, toggle],
  )

  return (
    <ThemeContext.Provider value={value}>
      <StyledThemeProvider theme={themes[themeName]}>
        <GlobalStyle />
        {children}
      </StyledThemeProvider>
    </ThemeContext.Provider>
  )
}
