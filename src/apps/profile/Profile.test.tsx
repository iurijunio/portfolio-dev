import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { ComponentProps } from 'react'
import { describe, expect, it, vi } from 'vitest'

import { profile } from '../../data/profile'
import { ThemeProvider } from '../../theme/ThemeProvider'
import { Profile } from './Profile'

type ProfileProps = ComponentProps<typeof Profile>

function renderProfile(overrides: Partial<ProfileProps> = {}) {
  const props: ProfileProps = {
    isOpen: true,
    onClose: vi.fn(),
    onMinimize: vi.fn(),
    onToggleMaximize: vi.fn(),
    ...overrides,
  }

  const view = render(<Profile {...props} />, { wrapper: ThemeProvider })

  return { props, view }
}

function getWindow() {
  return screen.getByRole('group', { name: 'Perfil' })
}

describe('Profile', () => {
  it('shows the profile window with the profile name', () => {
    renderProfile()

    expect(getWindow()).toBeInTheDocument()
    expect(screen.getByText(profile.name)).toBeInTheDocument()
  })

  it('calls onClose when the Fechar control is clicked', async () => {
    const user = userEvent.setup()
    const { props } = renderProfile()

    await user.click(screen.getByRole('button', { name: 'Fechar' }))

    expect(props.onClose).toHaveBeenCalledTimes(1)
  })

  it('calls onMinimize when the Minimizar control is clicked', async () => {
    const user = userEvent.setup()
    const { props } = renderProfile()

    await user.click(screen.getByRole('button', { name: 'Minimizar' }))

    expect(props.onMinimize).toHaveBeenCalledTimes(1)
  })

  it('calls onToggleMaximize when the Expandir control is clicked', async () => {
    const user = userEvent.setup()
    const { props } = renderProfile()

    await user.click(screen.getByRole('button', { name: 'Expandir' }))

    expect(props.onToggleMaximize).toHaveBeenCalledTimes(1)
  })

  it('keeps the window mounted but hidden while minimized', () => {
    renderProfile({ isMinimized: true })

    expect(screen.getByRole('group', { name: 'Perfil', hidden: true })).toBeInTheDocument()
  })

  it('focuses the window title bar when it opens', () => {
    const { view } = renderProfile({ isOpen: false })

    expect(screen.queryByRole('group', { name: 'Perfil' })).not.toBeInTheDocument()

    view.rerender(
      <Profile isOpen onClose={vi.fn()} onMinimize={vi.fn()} onToggleMaximize={vi.fn()} />,
    )

    expect(getWindow()).toHaveFocus()
  })

  it('focuses the window when it is restored from minimized', () => {
    const { view } = renderProfile({ isMinimized: true })

    view.rerender(
      <Profile
        isOpen
        isMinimized={false}
        onClose={vi.fn()}
        onMinimize={vi.fn()}
        onToggleMaximize={vi.fn()}
      />,
    )

    expect(getWindow()).toHaveFocus()
  })

  it('moves the window with the arrow keys', () => {
    const onMove = vi.fn()
    renderProfile({ onMove })

    fireEvent.keyDown(getWindow(), { key: 'ArrowRight' })

    expect(onMove).toHaveBeenCalledWith(12, 0)
  })
})
