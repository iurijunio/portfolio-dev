import { render, screen } from '@testing-library/react'
import { ThemeProvider } from '../../theme/ThemeProvider'
import { Sheet } from './Sheet'

test('renders sheet with WindowBar and controls', () => {
  render(
    <Sheet title="Teste" onMinimize={() => {}} onExpand={() => {}} onClose={() => {}}>
      <div>Conteúdo</div>
    </Sheet>,
    { wrapper: ThemeProvider },
  )
  expect(screen.getByText('Teste')).toBeInTheDocument()
  expect(screen.getByLabelText('Fechar')).toBeInTheDocument()
  expect(screen.getByText('Conteúdo')).toBeInTheDocument()
})

test('has data-layout="stack" attribute on small screens', () => {
  vi.mocked(window.matchMedia).mockImplementation((query: string) => ({
    matches: true,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  }))
  render(
    <Sheet title="Teste" onMinimize={() => {}} onExpand={() => {}} onClose={() => {}}>
      <div>Conteúdo</div>
    </Sheet>,
    { wrapper: ThemeProvider },
  )
  const stacked = document.querySelector('[data-layout="stack"]')
  expect(stacked).toBeInTheDocument()
})
