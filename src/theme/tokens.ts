export type ThemeName = 'dark' | 'light'

export interface Palette {
  text: string
  muted: string
  accent: string
  accentInk: string
  accentWash: string
  mint: string
  desktop: string
  glass: string
  panel: string
  chrome: string
  inset: string
  line: string
  highlight: string
}

export interface Spacing {
  xxs: string
  xs: string
  sm: string
  md: string
  lg: string
  xl: string
  xxl: string
}

export interface Radii {
  sm: string
  md: string
  lg: string
  xl: string
  window: string
  pill: string
  circle: string
}

export interface Shadows {
  window: string
  dock: string
  icon: string
  portrait: string
  badge: string
  inset: string
}

export interface Fonts {
  body: string
  mono: string
}

export interface Motion {
  ease: string
}

export interface Theme {
  name: ThemeName
  colors: Palette
  spacing: Spacing
  radii: Radii
  shadows: Shadows
  fonts: Fonts
  motion: Motion
}

declare module 'styled-components' {
  interface DefaultTheme extends Theme {
    name: ThemeName
  }
}

const spacing: Spacing = {
  xxs: '0.25rem',
  xs: '0.5rem',
  sm: '0.75rem',
  md: '1rem',
  lg: '1.5rem',
  xl: '2rem',
  xxl: '3rem',
}

const radii: Radii = {
  sm: '0.5rem',
  md: '0.65rem',
  lg: '1rem',
  xl: '1.35rem',
  window: '1.15rem',
  pill: '999px',
  circle: '50%',
}

const fonts: Fonts = {
  body: "system-ui, -apple-system, 'Segoe UI', sans-serif",
  mono: "'SFMono-Regular', 'Cascadia Code', Consolas, monospace",
}

const motion: Motion = {
  ease: '160ms ease-out',
}

export const darkPalette: Palette = {
  text: '#f7f4ff',
  muted: '#cbc3dc',
  accent: '#dcc7ff',
  accentInk: '#24123f',
  accentWash: '#c9a9ff22',
  mint: '#b2efd9',
  desktop: '#0e081a',
  glass: '#251a39d9',
  panel: '#1b1428',
  chrome: '#2b213b',
  inset: '#120c1e',
  line: '#d9c5ff29',
  highlight: '#f5eaff12',
}

export const lightPalette: Palette = {
  text: '#241a33',
  muted: '#5f5373',
  accent: '#6b3fae',
  accentInk: '#ffffff',
  accentWash: '#6b3fae1a',
  mint: '#1f7a63',
  desktop: '#f4f0fb',
  glass: '#ffffffd9',
  panel: '#fbf8ff',
  chrome: '#ece5f8',
  inset: '#f1ecfa',
  line: '#3c2a5f26',
  highlight: '#2a1b450d',
}

const darkShadows: Shadows = {
  window: '0 24px 62px #08051085, 0 6px 14px #08051045',
  dock: '0 14px 45px #08051290, inset 0 1px 0 #f5eaff12',
  icon: '0 5px 12px #11082176, inset 0 1px 0 #ffffff33',
  portrait: '0 4px 12px #11082080',
  badge: '0 2px 6px #08051189',
  inset: 'inset 0 2px 7px #08051163',
}

const lightShadows: Shadows = {
  window: '0 24px 62px #3b2a5a2e, 0 6px 14px #3b2a5a1f',
  dock: '0 14px 45px #3b2a5a26, inset 0 1px 0 #ffffffb3',
  icon: '0 5px 12px #3b2a5a26, inset 0 1px 0 #ffffffcc',
  portrait: '0 4px 12px #3b2a5a24',
  badge: '0 2px 6px #3b2a5a26',
  inset: 'inset 0 2px 7px #3b2a5a1a',
}

export const darkTheme: Theme = {
  name: 'dark',
  colors: darkPalette,
  spacing,
  radii,
  shadows: darkShadows,
  fonts,
  motion,
}

export const lightTheme: Theme = {
  name: 'light',
  colors: lightPalette,
  spacing,
  radii,
  shadows: lightShadows,
  fonts,
  motion,
}
