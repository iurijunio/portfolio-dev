import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Button } from './Button'

describe('Button', () => {
  it('renders children', () => {
    render(<Button>Click me</Button>)
    expect(screen.getByRole('button', { name: /click me/i })).toBeInTheDocument()
  })

  it('supports primary variant (default)', () => {
    render(
      <Button $variant="primary" data-testid="btn">
        Primary
      </Button>,
    )
    const btn = screen.getByTestId('btn')
    expect(btn.className).not.toBe('')
    expect(btn).not.toHaveAttribute('$variant')
  })

  it('supports secondary variant', () => {
    render(
      <Button $variant="secondary" data-testid="btn">
        Secondary
      </Button>,
    )
    const btn = screen.getByTestId('btn')
    expect(btn.className).not.toBe('')
    expect(btn).not.toHaveAttribute('$variant')
  })

  it('handles disabled state', () => {
    render(
      <Button disabled data-testid="btn">
        Disabled
      </Button>,
    )
    const btn = screen.getByTestId('btn')
    expect(btn).toBeDisabled()
  })

  it('supports keyboard activation via click', async () => {
    const handleClick = vi.fn()
    render(
      <Button onClick={handleClick} data-testid="btn">
        Submit
      </Button>,
    )
    const btn = screen.getByTestId('btn')
    await userEvent.click(btn)
    expect(handleClick).toHaveBeenCalledTimes(1)
  })

  it('supports keyboard activation via Enter', async () => {
    const handleClick = vi.fn()
    render(
      <Button onClick={handleClick} data-testid="btn">
        Submit
      </Button>,
    )
    const btn = screen.getByTestId('btn')
    await userEvent.keyboard('{Enter}')
    expect(handleClick).toHaveBeenCalledTimes(0)
    btn.focus()
    await userEvent.keyboard('{Enter}')
    expect(handleClick).toHaveBeenCalledTimes(1)
  })
})
