import { render, screen } from '@testing-library/react'
import { ThemeProvider } from '../../theme/ThemeProvider'
import { WindowBar } from './WindowBar'

test('renders window bar with title and controls', () => {
  render(<WindowBar title="Teste" onMinimize={() => {}} onExpand={() => {}} onClose={() => {}} />, {
    wrapper: ThemeProvider,
  })
  expect(screen.getByText('Teste')).toBeDefined()
  expect(screen.getByLabelText('Fechar')).toBeDefined()
})
