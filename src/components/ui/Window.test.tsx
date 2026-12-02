import { render, screen } from '@testing-library/react'
import { Window } from './Window'

test('renders window with title, content and controls', () => {
  render(
    <Window title="Janela" onMinimize={() => {}} onExpand={() => {}} onClose={() => {}}>
      <div>Conteúdo</div>
    </Window>,
  )
  expect(screen.getByText('Janela')).toBeDefined()
  expect(screen.getByText('Conteúdo')).toBeDefined()
  expect(screen.getByLabelText('Fechar')).toBeDefined()
})
