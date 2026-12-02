import { render, screen } from '@testing-library/react'
import { Hero } from './Hero'

describe('Hero', () => {
  it('renders role=heading and heading level 1', () => {
    render(<Hero />)
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument()
  })

  it('renders cargo (title) from profile', () => {
    render(<Hero />)
    expect(screen.getByText('TODO(profile)')).toBeInTheDocument()
  })

  it('renders Ênfase (headline) from profile', () => {
    render(<Hero />)
    expect(screen.getByText(/TODO\(profile\)/)).toBeInTheDocument()
  })

  it('renders description from profile', () => {
    render(<Hero />)
    expect(screen.getByText('TODO(profile)')).toBeInTheDocument()
  })
})
