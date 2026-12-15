import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { AppRouter } from '@/app/router'
import { renderWithRouter } from '@/test/renderWithRouter'

describe('LandingPage', () => {
  it('renders logo, hero and primary CTAs', () => {
    renderWithRouter(<AppRouter />, { initialEntries: ['/'] })

    expect(screen.getAllByRole('img', { name: /Genova/i }).length).toBeGreaterThanOrEqual(1)
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /Independent publishing for stories that deserve a careful home/i,
      }),
    ).toBeInTheDocument()
    expect(
      screen.getAllByRole('link', { name: /Browse the sample catalogue/i }).length,
    ).toBeGreaterThan(0)
    expect(screen.getByRole('link', { name: /Open Creator Studio/i })).toBeInTheDocument()
    expect(screen.getAllByText(/Sample catalogue for design review/i).length).toBeGreaterThan(0)
  })
})
