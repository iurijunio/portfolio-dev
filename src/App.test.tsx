import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import { App } from './App'
import { profile } from './data/profile'

function getProfileButton() {
  return screen.getByRole('button', { name: 'Perfil' })
}

function getProfileWindow() {
  return screen.queryByRole('group', { name: 'Perfil' })
}

describe('App', () => {
  it('mostra o relógio na barra do sistema', () => {
    render(<App />)

    expect(screen.getByText(/\d{1,2}:\d{2}/)).toBeInTheDocument()
  })

  it('mostra o título do hero com o texto do perfil', () => {
    render(<App />)

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(profile.headline)
  })

  it('abre a janela Perfil no primeiro render', () => {
    render(<App />)

    expect(getProfileWindow()).toBeInTheDocument()
    expect(getProfileWindow()).toHaveTextContent(profile.name)
  })

  it('minimiza a janela Perfil pelo dock e restaura no segundo clique', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(getProfileButton())

    expect(getProfileWindow()).not.toBeInTheDocument()
    expect(getProfileButton()).toHaveAttribute('aria-pressed', 'false')

    await user.click(getProfileButton())

    expect(getProfileWindow()).toBeInTheDocument()
  })

  it('devolve o foco ao botão Perfil do dock quando a janela fecha', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('button', { name: 'Fechar' }))

    expect(getProfileWindow()).not.toBeInTheDocument()
    expect(getProfileButton()).toHaveFocus()
  })

  it('fecha com Escape e devolve o foco ao botão Perfil do dock', () => {
    render(<App />)

    const window = getProfileWindow()
    expect(window).not.toBeNull()
    window?.focus()
    fireEvent.keyDown(window as HTMLElement, { key: 'Escape' })

    expect(getProfileWindow()).not.toBeInTheDocument()
    expect(getProfileButton()).toHaveFocus()
  })

  it('foca a janela Perfil ao abri-la pelo dock', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('button', { name: 'Fechar' }))
    await user.click(getProfileButton())

    expect(getProfileWindow()).toHaveFocus()
  })
})
