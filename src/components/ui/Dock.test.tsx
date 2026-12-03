import { createRef, useState } from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { ThemeProvider } from '../../theme/ThemeProvider'
import { Profile } from '../../apps/profile/Profile'
import { Dock } from './Dock'

function Desktop() {
  const [isProfileOpen, setIsProfileOpen] = useState(true)

  return (
    <>
      <Profile
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
        onMinimize={() => {}}
        onToggleMaximize={() => {}}
      />
      <Dock onProfileOpen={() => setIsProfileOpen(true)} />
    </>
  )
}

function indicatorOf(button: HTMLElement) {
  return button.querySelector('span[aria-hidden="true"]')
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
    expect(screen.queryByRole('group', { name: 'Perfil' })).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Perfil' }))
    expect(screen.getByRole('group', { name: 'Perfil' })).toBeInTheDocument()
  })

  it('attaches the profile button ref to the Perfil button', () => {
    const ref = createRef<HTMLButtonElement>()

    render(
      <ThemeProvider>
        <Dock onProfileOpen={() => {}} profileButtonRef={ref} />
      </ThemeProvider>,
    )

    expect(ref.current).toBe(screen.getByRole('button', { name: 'Perfil' }))
  })

  it('toggles the profile window once when a toggle handler is given', async () => {
    const user = userEvent.setup()
    const onProfileToggle = vi.fn()
    const onProfileOpen = vi.fn()
    render(
      <ThemeProvider>
        <Dock onProfileOpen={onProfileOpen} onProfileToggle={onProfileToggle} />
      </ThemeProvider>,
    )

    await user.click(screen.getByRole('button', { name: 'Perfil' }))

    expect(onProfileToggle).toHaveBeenCalledTimes(1)
    expect(onProfileOpen).not.toHaveBeenCalled()
  })

  it('opens the profile window through onProfileOpen without a toggle handler', async () => {
    const user = userEvent.setup()
    const onProfileOpen = vi.fn()
    render(
      <ThemeProvider>
        <Dock onProfileOpen={onProfileOpen} />
      </ThemeProvider>,
    )

    await user.click(screen.getByRole('button', { name: 'Perfil' }))

    expect(onProfileOpen).toHaveBeenCalledTimes(1)
  })

  it('shows the pressed state and the indicator while the profile is open', () => {
    render(
      <ThemeProvider>
        <Dock onProfileOpen={() => {}} isProfileOpen />
      </ThemeProvider>,
    )

    const button = screen.getByRole('button', { name: 'Perfil' })

    expect(button).toHaveAttribute('aria-pressed', 'true')
    expect(indicatorOf(button)).not.toBeNull()
  })

  it('clears the pressed state but keeps the indicator while the profile is minimized', () => {
    render(
      <ThemeProvider>
        <Dock onProfileOpen={() => {}} isProfileOpen isProfileMinimized />
      </ThemeProvider>,
    )

    const button = screen.getByRole('button', { name: 'Perfil' })

    expect(button).toHaveAttribute('aria-pressed', 'false')
    expect(indicatorOf(button)).not.toBeNull()
  })

  it('shows no indicator while the profile is closed', () => {
    render(
      <ThemeProvider>
        <Dock onProfileOpen={() => {}} />
      </ThemeProvider>,
    )

    const button = screen.getByRole('button', { name: 'Perfil' })

    expect(button).toHaveAttribute('aria-pressed', 'false')
    expect(indicatorOf(button)).toBeNull()
  })

  it('paints the open indicator as a sibling element, not as the icon', () => {
    render(
      <ThemeProvider>
        <Dock onProfileOpen={() => {}} isProfileOpen />
      </ThemeProvider>,
    )

    const button = screen.getByRole('button', { name: 'Perfil' })
    const icon = button.querySelector('svg')
    const indicator = indicatorOf(button)

    expect(icon).not.toBeNull()
    expect(indicator).not.toBeNull()
    expect(indicator).not.toBe(icon)
    expect(button).toContainElement(indicator as HTMLElement)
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
    expect(screen.getByRole('button', { name: 'Perfil' })).toHaveFocus()

    await user.tab()
    expect(screen.getByRole('button', { name: 'Perfil' })).not.toHaveFocus()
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
