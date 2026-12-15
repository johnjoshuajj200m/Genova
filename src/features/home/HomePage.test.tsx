import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { HomePage } from './HomePage'

describe('HomePage', () => {
  it('renders the Genova brand and foundation messaging', () => {
    render(<HomePage />)

    expect(screen.getByRole('heading', { level: 1, name: 'GENOVA' })).toBeInTheDocument()
    expect(screen.getByText(/African Queer Stories & Community/i)).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Engineering foundation' })).toBeInTheDocument()
  })
})
