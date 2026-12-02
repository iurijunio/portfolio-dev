import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { ThemeProvider } from '../../theme/ThemeProvider'
import { Profile } from './Profile'

describe('Profile', () => {
  it('shows the profile window on load', () => {
    render(
      <ThemeProvider>
        <Profile />
      </ThemeProvider>,
    )

    expect(screen.getByRole('region', { name: 'Perfil' })).toBeInTheDocument()
    expect(screen.getByText('Perfil', { selector: 'span' })).toBeInTheDocument()
  })

  it('closes the window when the Fechar button is clicked', () => {
    render(
      <ThemeProvider>
        <Profile />
      </ThemeProvider>,
    )

    fireEvent.click(screen.getByRole('button', { name: 'Fechar' }))

    expect(screen.queryByRole('region', { name: 'Perfil' })).not.toBeInTheDocument()
  })

  it('keeps the profile window at a fixed position', () => {
    render(
      <ThemeProvider>
        <Profile />
      </ThemeProvider>,
    )

    expect(screen.getByRole('region', { name: 'Perfil' })).toHaveStyle({
      position: 'fixed',
      left: '32px',
    })
  })

  it('limits the profile window width to the viewport', () => {
    render(
      <ThemeProvider>
        <Profile />
      </ThemeProvider>,
    )

    const panel = screen.getByRole('region', { name: 'Perfil' })
    const css = Array.from(document.querySelectorAll('style'))
      .map((style) => style.textContent)
      .join('')
    const hasMaxWidth = Array.from(panel.classList).some((name) =>
      new RegExp(`\\.${name}\\{[^}]*max-width:\\s*calc\\(100vw`).test(css),
    )

    expect(hasMaxWidth).toBe(true)
  })
})
