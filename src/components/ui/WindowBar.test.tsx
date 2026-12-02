import { render, screen } from '@testing-library/react'
import { WindowBar } from './WindowBar'

test('renders window bar with title and controls', () => {
  render(<WindowBar title="Teste" onMinimize={() => {}} onExpand={() => {}} onClose={() => {}} />)
  expect(screen.getByText('Teste')).toBeDefined()
  expect(screen.getByLabelText('Fechar')).toBeDefined()
})
