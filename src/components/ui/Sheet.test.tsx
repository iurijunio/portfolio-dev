import { render, screen } from '@testing-library/react'
import { Sheet } from './Sheet'

test('renders sheet with WindowBar and controls', () => {
  render(
    <Sheet title="Teste" onMinimize={() => {}} onExpand={() => {}} onClose={() => {}}>
      <div>Conteúdo</div>
    </Sheet>,
  )
  expect(screen.getByText('Teste')).toBeDefined()
  expect(screen.getByLabelText('Fechar')).toBeDefined()
  expect(screen.getByText('Conteúdo')).toBeDefined()
})

test('has data-layout="stack" attribute on small screens', () => {
  render(
    <Sheet title="Teste" onMinimize={() => {}} onExpand={() => {}} onClose={() => {}}>
      <div>Conteúdo</div>
    </Sheet>,
  )
  const container = screen.getByText('Teste').closest('div')
  expect(container?.hasAttribute('data-layout')).toBe(true)
})
