import { darkTheme, lightTheme } from './tokens'
import type { Theme, ThemeName } from './tokens'

export const THEME_STORAGE_KEY = 'portfolio:theme'

export const DEFAULT_THEME_NAME: ThemeName = 'dark'

export const themes: Record<ThemeName, Theme> = {
  dark: darkTheme,
  light: lightTheme,
}

export function isThemeName(value: string | null): value is ThemeName {
  return value === 'dark' || value === 'light'
}

export function readStoredTheme(): ThemeName | null {
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY)
    return isThemeName(stored) ? stored : null
  } catch {
    return null
  }
}

export function writeStoredTheme(name: ThemeName): void {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, name)
  } catch {
    return
  }
}

export function readSystemTheme(): ThemeName {
  if (typeof window.matchMedia !== 'function') {
    return DEFAULT_THEME_NAME
  }

  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : DEFAULT_THEME_NAME
}
