import { render, screen, fireEvent } from '@testing-library/react'
import { ThemeProvider } from '../../theme/ThemeProvider'
import { ThemeToggle } from './ThemeToggle'

test('renders theme toggle button with moon icon in dark mode', () => {
  const { container } = render(
    <ThemeProvider>
      <ThemeToggle />
    </ThemeProvider>,
  )

  const button = screen.getByRole('button', { name: /tema/ })
  expect(button).toBeInTheDocument()
  expect(container.querySelector('svg.lucide-moon')).toBeInTheDocument()
})

test('toggles theme and changes icon', () => {
  const { container } = render(
    <ThemeProvider>
      <ThemeToggle />
    </ThemeProvider>,
  )

  const button = screen.getByRole('button', { name: /tema/ })
  fireEvent.click(button)
  expect(container.querySelector('svg.lucide-sun')).toBeInTheDocument()
})
