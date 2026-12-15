import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { AppRouter } from '@/app/router'
import { renderWithRouter } from '@/test/renderWithRouter'

describe('MemberHomePage', () => {
  it('shows discovery shelves with covers and preview banner', () => {
    renderWithRouter(<AppRouter />, { initialEntries: ['/app'] })

    expect(
      screen.getByText(/Illustrative preview session — authentication server not connected/i),
    ).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /Discover stories/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /Recommended for you/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /Trending this week/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /African queer literature/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /Featured authors/i })).toBeInTheDocument()
    expect(screen.getAllByAltText(/Sample cover for/i).length).toBeGreaterThan(5)
  })
})
