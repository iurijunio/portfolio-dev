import { render, screen, fireEvent } from '@testing-library/react'
import { ThemeProvider } from '../../theme/ThemeProvider'
import { ThemeToggle } from './ThemeToggle'

test('renders theme toggle button with moon icon in dark mode', () => {
  render(
    <ThemeProvider>
      <ThemeToggle />
    </ThemeProvider>,
  )

  const button = screen.getByRole('button', { name: /tema/ })
  expect(button).toBeInTheDocument()
  expect(button).toHaveTextContent('🌙')
})

test('toggles theme and changes icon', () => {
  render(
    <ThemeProvider>
      <ThemeToggle />
    </ThemeProvider>,
  )

  const button = screen.getByRole('button', { name: /tema/ })
  fireEvent.click(button)
  expect(button).toHaveTextContent('☀️')
})
