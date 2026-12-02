import { render, screen, fireEvent } from '@testing-library/react'
import { WindowControls } from './WindowControls'

test('renders window controls and triggers callbacks', () => {
  const onMinimize = vi.fn()
  const onExpand = vi.fn()
  const onClose = vi.fn()

  render(<WindowControls onMinimize={onMinimize} onExpand={onExpand} onClose={onClose} />)

  fireEvent.click(screen.getByLabelText('Minimizar'))
  expect(onMinimize).toHaveBeenCalled()

  fireEvent.click(screen.getByLabelText('Expandir'))
  expect(onExpand).toHaveBeenCalled()

  fireEvent.click(screen.getByLabelText('Fechar'))
  expect(onClose).toHaveBeenCalled()
})
