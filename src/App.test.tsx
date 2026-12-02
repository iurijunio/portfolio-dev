import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { App } from './App'
import { profile } from './data/profile'

describe('App', () => {
  it('mostra o relógio na barra do sistema', () => {
    render(<App />)

    expect(screen.getByText(/\d{1,2}:\d{2}/)).toBeInTheDocument()
  })

  it('mostra o título do hero com o texto do perfil', () => {
    render(<App />)

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(profile.headline)
  })
})
