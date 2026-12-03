import { act, fireEvent, render, screen } from '@testing-library/react'
import type { ComponentProps } from 'react'

import { ThemeProvider } from '../../theme/ThemeProvider'
import { Window } from './Window'

type WindowProps = ComponentProps<typeof Window>

function renderWindow(overrides: Partial<WindowProps> = {}) {
  const onMinimize = vi.fn()
  const onExpand = vi.fn()
  const onClose = vi.fn()

  render(
    <Window
      title="Janela"
      onMinimize={onMinimize}
      onExpand={onExpand}
      onClose={onClose}
      {...overrides}
    >
      <div>Conteúdo</div>
    </Window>,
    { wrapper: ThemeProvider },
  )

  return { onMinimize, onExpand, onClose }
}

function getFrame() {
  return screen.getByRole('group', { name: 'Janela' })
}

test('renders window with title, content and controls', () => {
  renderWindow()

  expect(getFrame()).toBeInTheDocument()
  expect(screen.getByText('Conteúdo')).toBeInTheDocument()
  expect(screen.getByLabelText('Fechar')).toBeInTheDocument()
})

test('moves the window while the title bar is dragged', () => {
  const onMove = vi.fn()
  renderWindow({ onMove, position: { x: 10, y: 10 } })

  fireEvent.pointerDown(screen.getByText('Janela'), { pointerId: 1, clientX: 100, clientY: 100 })
  fireEvent.pointerMove(getFrame(), { pointerId: 1, clientX: 130, clientY: 115 })

  expect(onMove).toHaveBeenCalledTimes(1)
  expect(onMove).toHaveBeenCalledWith(30, 15)
})

test('moves the window with the arrow keys', () => {
  const onMove = vi.fn()
  renderWindow({ onMove })

  fireEvent.keyDown(getFrame(), { key: 'ArrowRight' })
  expect(onMove).toHaveBeenLastCalledWith(12, 0)

  fireEvent.keyDown(getFrame(), { key: 'ArrowRight', shiftKey: true })
  expect(onMove).toHaveBeenLastCalledWith(48, 0)
})

test('green control reflects the maximized state', () => {
  const onExpand = vi.fn()
  const controls = { title: 'Janela', onMinimize: () => {}, onExpand, onClose: () => {} }

  const view = render(
    <Window {...controls} isMaximized={false}>
      <div>Conteúdo</div>
    </Window>,
    { wrapper: ThemeProvider },
  )

  fireEvent.click(screen.getByRole('button', { name: 'Expandir' }))
  expect(onExpand).toHaveBeenCalledTimes(1)

  view.rerender(
    <Window {...controls} isMaximized>
      <div>Conteúdo</div>
    </Window>,
  )

  expect(screen.getByRole('button', { name: 'Restaurar' })).toHaveAttribute('aria-pressed', 'true')
})

test('Escape closes the window', () => {
  const { onClose, onMinimize } = renderWindow()

  fireEvent.keyDown(getFrame(), { key: 'Escape' })

  expect(onClose).toHaveBeenCalledTimes(1)
  expect(onMinimize).not.toHaveBeenCalled()
})

test('any other key keeps the window open without minimizing', () => {
  const { onClose, onMinimize } = renderWindow()

  fireEvent.keyDown(getFrame(), { key: 'Enter' })

  expect(onClose).not.toHaveBeenCalled()
  expect(onMinimize).not.toHaveBeenCalled()
})

test('Escape inside the frame closes the window once', () => {
  const { onClose } = renderWindow()

  fireEvent.keyDown(screen.getByLabelText('Fechar'), { key: 'Escape' })

  expect(onClose).toHaveBeenCalledTimes(1)
})

test('stacked card has no maximize control and comes forward on focus', () => {
  const onActivate = vi.fn()
  renderWindow({ isStacked: true, onActivate })

  expect(screen.queryByRole('button', { name: 'Expandir' })).not.toBeInTheDocument()
  expect(getFrame()).toHaveAttribute('data-layout', 'stack')

  act(() => {
    getFrame().focus()
  })

  expect(onActivate).toHaveBeenCalledTimes(1)
})
