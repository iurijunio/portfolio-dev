import { render, screen } from '@testing-library/react'
import { ThemeProvider } from '../../theme/ThemeProvider'
import { SystemBar } from './SystemBar'

test('renders brand, menu items, time and theme toggle', () => {
  render(
    <ThemeProvider>
      <SystemBar />
    </ThemeProvider>,
  )

  expect(screen.getByText('Portfólio')).toBeInTheDocument()
  expect(screen.getByText('Sobre')).toBeInTheDocument()
  expect(screen.getByText('Projetos')).toBeInTheDocument()
  expect(screen.getByText('Mensagens')).toBeInTheDocument()
  expect(screen.getByText('Contato')).toBeInTheDocument()
  expect(screen.getByRole('button', { name: /tema/ })).toBeInTheDocument()
})

test('renders time display', () => {
  render(
    <ThemeProvider>
      <SystemBar />
    </ThemeProvider>,
  )

  const timeDisplay = screen.getByText(/\d{1,2}:\d{2}:\d{2}/)
  expect(timeDisplay).toBeInTheDocument()
})
