import { useState } from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import { ThemeProvider } from '../../theme/ThemeProvider'
import { Profile } from '../../apps/profile/Profile'
import { Dock } from './Dock'

function Desktop() {
  const [isProfileOpen, setIsProfileOpen] = useState(true)

  return (
    <>
      <Profile isOpen={isProfileOpen} onClose={() => setIsProfileOpen(false)} />
      <Dock onProfileOpen={() => setIsProfileOpen(true)} />
    </>
  )
}

describe('Dock', () => {
  it('reopens the profile window from the profile icon', async () => {
    const user = userEvent.setup()
    render(
      <ThemeProvider>
        <Desktop />
      </ThemeProvider>,
    )

    await user.click(screen.getByRole('button', { name: 'Fechar' }))
    expect(screen.queryByRole('region', { name: 'Perfil' })).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Abrir perfil' }))
    expect(screen.getByRole('region', { name: 'Perfil' })).toBeInTheDocument()
  })

  it('keeps Terminal, Chat and Lixeira disabled', () => {
    render(
      <ThemeProvider>
        <Dock onProfileOpen={() => {}} />
      </ThemeProvider>,
    )

    expect(screen.getByRole('button', { name: 'Terminal' })).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Chat' })).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Lixeira' })).toBeDisabled()
  })

  it('skips disabled buttons when navigating with Tab', async () => {
    const user = userEvent.setup()
    render(
      <ThemeProvider>
        <Dock onProfileOpen={() => {}} />
      </ThemeProvider>,
    )

    await user.tab()
    expect(screen.getByRole('button', { name: 'Abrir perfil' })).toHaveFocus()

    await user.tab()
    expect(screen.getByRole('button', { name: 'Abrir perfil' })).not.toHaveFocus()
    expect(document.body).toHaveFocus()
  })

  it('limits the dock bar to 100vw', () => {
    render(
      <ThemeProvider>
        <Dock onProfileOpen={() => {}} />
      </ThemeProvider>,
    )

    const bar = screen.getByRole('navigation', { name: 'Aplicativos' })
    const css = Array.from(document.querySelectorAll('style'))
      .map((style) => style.textContent)
      .join('')
    const hasMaxWidth = Array.from(bar.classList).some((name) =>
      new RegExp(`\\.${name}\\{[^}]*max-width:\\s*100vw`).test(css),
    )

    expect(hasMaxWidth).toBe(true)
  })
})
