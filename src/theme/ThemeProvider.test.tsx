import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { THEME_STORAGE_KEY } from './theme'
import { ThemeProvider } from './ThemeProvider'
import { useTheme } from './useTheme'

function ThemeProbe() {
  const { themeName, toggle } = useTheme()

  return (
    <section>
      <p>{`Tema atual: ${themeName}`}</p>
      <button type="button" onClick={toggle}>
        Alternar tema
      </button>
    </section>
  )
}

function mockSystemTheme(preferred: 'dark' | 'light') {
  vi.stubGlobal('matchMedia', (query: string) => ({
    matches: preferred === 'light',
    media: query,
    onchange: null,
    addEventListener: () => undefined,
    removeEventListener: () => undefined,
    addListener: () => undefined,
    removeListener: () => undefined,
    dispatchEvent: () => false,
  }))
}

function renderThemeProvider() {
  return render(
    <ThemeProvider>
      <ThemeProbe />
    </ThemeProvider>,
  )
}

beforeEach(() => {
  window.localStorage.clear()
  document.documentElement.removeAttribute('data-theme')
  mockSystemTheme('dark')
})

afterEach(() => {
  vi.unstubAllGlobals()
  document.documentElement.removeAttribute('data-theme')
})

describe('ThemeProvider', () => {
  it('segue o tema do sistema quando não há escolha salva', () => {
    mockSystemTheme('light')

    renderThemeProvider()

    expect(document.documentElement.dataset.theme).toBe('light')
    expect(screen.getByText('Tema atual: light')).toBeInTheDocument()
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBeNull()
  })

  it('alterna o tema, marca o html e guarda a escolha', async () => {
    const user = userEvent.setup()
    renderThemeProvider()

    expect(document.documentElement.dataset.theme).toBe('dark')

    await user.click(screen.getByRole('button', { name: 'Alternar tema' }))

    expect(document.documentElement.dataset.theme).toBe('light')
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe('light')
  })

  it('restaura a escolha salva depois de remontar', async () => {
    const user = userEvent.setup()
    const firstRender = renderThemeProvider()

    await user.click(screen.getByRole('button', { name: 'Alternar tema' }))
    firstRender.unmount()

    renderThemeProvider()

    expect(document.documentElement.dataset.theme).toBe('light')
    expect(screen.getByText('Tema atual: light')).toBeInTheDocument()
  })
})
