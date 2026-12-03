import { render, screen } from '@testing-library/react'
import { Icon, type IconName } from './Icon'

describe('Icon', () => {
  const iconNames: IconName[] = [
    'minimize',
    'maximize',
    'restore',
    'close',
    'user',
    'terminal',
    'chat',
    'trash',
    'sun',
    'moon',
  ]

  const controlNames: IconName[] = ['minimize', 'maximize', 'restore', 'close']

  it.each(iconNames)('renders %s icon with aria-hidden', (name) => {
    render(<Icon name={name} data-testid={`icon-${name}`} />)
    const svg = screen.getByTestId(`icon-${name}`)
    expect(svg).toHaveAttribute('aria-hidden', 'true')
    expect(svg.tagName.toLowerCase()).toBe('svg')
  })

  it.each(controlNames)('draws a shape inside the %s control icon', (name) => {
    render(<Icon name={name} data-testid={`control-${name}`} />)
    const svg = screen.getByTestId(`control-${name}`)
    expect(svg.tagName.toLowerCase()).toBe('svg')
    expect(svg.childElementCount).toBeGreaterThan(0)
  })

  it('applies custom size', () => {
    render(<Icon name="user" size={32} data-testid="icon" />)
    const svg = screen.getByTestId('icon')
    expect(svg).toHaveAttribute('width', '32')
    expect(svg).toHaveAttribute('height', '32')
  })

  it('applies custom className', () => {
    render(<Icon name="terminal" className="custom-class" data-testid="icon" />)
    const svg = screen.getByTestId('icon')
    expect(svg).toHaveClass('custom-class')
  })
})
