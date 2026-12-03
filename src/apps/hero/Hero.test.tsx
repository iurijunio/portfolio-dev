import { render, screen } from '@testing-library/react'
import { ThemeProvider } from '../../theme/ThemeProvider'
import { Hero } from './Hero'

describe('Hero', () => {
  it('renders role=heading and heading level 1', () => {
    render(<Hero />, { wrapper: ThemeProvider })
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument()
  })

  it('renders the three profile texts (title, headline, about)', () => {
    render(<Hero />, { wrapper: ThemeProvider })
    expect(screen.getAllByText('TODO(profile)')).toHaveLength(3)
  })

  it('renders the headline from profile as emphasis inside the h1', () => {
    render(<Hero />, { wrapper: ThemeProvider })
    const heading = screen.getByRole('heading', { level: 1 })
    expect(heading.querySelector('em')).toHaveTextContent('TODO(profile)')
  })

  it('renders description from profile as the last paragraph text', () => {
    render(<Hero />, { wrapper: ThemeProvider })
    const matches = screen.getAllByText('TODO(profile)')
    expect(matches[2]?.tagName).toBe('P')
  })
})
